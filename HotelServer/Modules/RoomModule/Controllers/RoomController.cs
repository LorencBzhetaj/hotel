using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Hotel.Modules.RoomModule.Application.Interfaces;
using Hotel.Modules.RoomModule.DTOs;

namespace Hotel.Modules.RoomModule.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RoomController : ControllerBase
    {
        private readonly IRoomService _roomService;
        public RoomController(IRoomService roomService) => _roomService = roomService;

        // Public
        [HttpGet("get-rooms")]
        public async Task<IActionResult> GetRooms()
        {
            var response = await _roomService.GetRooms();
            return Ok(response);
        }

        // Public — used by RoomDetail and BookingInquiry to avoid fetching all rooms
        [HttpGet("get-room/{roomId:int}")]
        public async Task<IActionResult> GetRoomById(int roomId)
        {
            if (roomId <= 0) return BadRequest(new { message = "Invalid room ID." });
            var response = await _roomService.GetRoomById(roomId);
            if (!response.Success) return NotFound(response);
            return Ok(response);
        }

        // Admin-only
        [Authorize]
        [HttpPost("create-room")]
        public async Task<IActionResult> CreateRoom([FromBody] CreateRoomRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            return Ok(await _roomService.CreateRoom(request));
        }

        [Authorize]
        [HttpPut("edit-room")]
        public async Task<IActionResult> EditRoom([FromBody] Room request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            if (request.Id <= 0) return BadRequest(new { message = "Invalid room ID." });
            return Ok(await _roomService.EditRoom(request));
        }

        [Authorize]
        [HttpDelete("delete-room/{roomId:int}")]
        public async Task<IActionResult> DeleteRoom(int roomId)
        {
            if (roomId <= 0) return BadRequest(new { message = "Invalid room ID." });
            return Ok(await _roomService.DeleteRoom(roomId));
        }
    }
}
