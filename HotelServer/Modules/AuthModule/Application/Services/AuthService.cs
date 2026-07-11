using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using Hotel.Modules.AuthModule.Application.Interfaces;
using Hotel.Modules.AuthModule.DTOs;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Hotel.Modules.AuthModule.Application.Services
{
    public class AuthService : IAuthService
    {
        private readonly UserManager<IdentityUser> _userManager;
        private readonly IConfiguration _configuration;
        private readonly RoleManager<IdentityRole> _roleManager;

        public AuthService(UserManager<IdentityUser> userManager, IConfiguration configuration, RoleManager<IdentityRole> roleManager)
        {
            _userManager = userManager;
            _configuration = configuration;
            _roleManager = roleManager;
        }

        public async Task<string> GenerateJwtToken(IdentityUser user)
        {
            var jwtSettings = _configuration.GetSection("Jwt");
            var keyString = jwtSettings["Key"] ?? throw new InvalidOperationException("JWT Key is not configured.");
            
            if (keyString.Length < 32)
                throw new InvalidOperationException("JWT Key must be at least 32 characters.");
            
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(keyString));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var roles = await _userManager.GetRolesAsync(user);

            var claims = new List<Claim>
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.Id),
                new Claim(ClaimTypes.NameIdentifier, user.Id),
                new Claim(ClaimTypes.Email, user.Email ?? string.Empty),
                new Claim(ClaimTypes.Name, user.UserName ?? string.Empty),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };

            // Include roles in claims
            foreach (var role in roles)
                claims.Add(new Claim(ClaimTypes.Role, role));

            var durationMinutes = int.TryParse(jwtSettings["DurationInMinutes"], out var d) ? d : 60;

            var token = new JwtSecurityToken(
                issuer: jwtSettings["Issuer"],
                audience: jwtSettings["Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(durationMinutes),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        public async Task<LoginResponse> Login(LoginRequest loginRequest)
        {
            try
            {
                var user = await _userManager.FindByEmailAsync(loginRequest.Email);
                if (user == null)
                {
                    // Constant-time response to prevent user enumeration
                    return new LoginResponse { Success = false, Message = "Invalid email or password." };
                }

                var isValidPassword = await _userManager.CheckPasswordAsync(user, loginRequest.Password);
                if (!isValidPassword)
                {
                    return new LoginResponse { Success = false, Message = "Invalid email or password." };
                }

                var token = await GenerateJwtToken(user);
                return new LoginResponse
                {
                    Success = true,
                    Message = "Login successful.",
                    Token = token
                };
            }
            catch (Exception ex)
            {
                // Don't expose internal exception details to the client
                return new LoginResponse { Success = false, Message = "An error occurred during login. Please try again." };
            }
        }
    }
}
