using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Hotel.Modules.AuthModule.Application.Interfaces;
using Hotel.Modules.AuthModule.DTOs;

namespace Hotel.Modules.AuthModule.Controller
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        public AuthController(IAuthService authService) => _authService = authService;

        // 5 attempts per IP per 15 minutes — mitigates brute-force attacks
        [HttpPost("login")]
        [EnableRateLimiting("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest loginRequest)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var response = await _authService.Login(loginRequest);
            // Always 200 — never 401 — to avoid leaking whether the email exists
            return Ok(response);
        }
    }
}
