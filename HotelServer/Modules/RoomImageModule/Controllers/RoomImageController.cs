using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Hotel.Modules.RoomImageModule.Application.Interfaces;
using Hotel.Modules.RoomImageModule.DTOs;

namespace Hotel.Modules.RoomImageModule.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RoomImageController : ControllerBase
    {
        private readonly IRoomImageService _service;

        public RoomImageController(IRoomImageService service)
        {
            _service = service;
        }

        // Public: room detail page can load images
        [HttpGet("get-images/{roomId:int}")]
        public async Task<IActionResult> GetImages(int roomId)
        {
            if (roomId <= 0) return BadRequest(new { message = "Invalid room ID." });
            return Ok(await _service.GetImagesByRoomId(roomId));
        }

        [Authorize]
        [HttpPost("add-image")]
        public async Task<IActionResult> AddImage([FromBody] AddRoomImageRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            return Ok(await _service.AddImage(request));
        }

        [Authorize]
        [HttpDelete("delete-image/{imageId:int}")]
        public async Task<IActionResult> DeleteImage(int imageId)
        {
            if (imageId <= 0) return BadRequest(new { message = "Invalid image ID." });
            return Ok(await _service.DeleteImage(imageId));
        }
    }
}
