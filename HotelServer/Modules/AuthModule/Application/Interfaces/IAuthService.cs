using Microsoft.AspNetCore.Identity;
using Hotel.Modules.AuthModule.DTOs;

namespace Hotel.Modules.AuthModule.Application.Interfaces
{
    public interface IAuthService
    {
        Task<string> GenerateJwtToken(IdentityUser user);
        Task<LoginResponse> Login(LoginRequest loginRequest);
    }
}
