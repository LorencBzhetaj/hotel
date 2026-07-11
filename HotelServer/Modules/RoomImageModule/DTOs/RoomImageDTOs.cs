using System.ComponentModel.DataAnnotations;

namespace Hotel.Modules.RoomImageModule.DTOs
{
    public class AddRoomImageRequest
    {
        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Invalid room ID.")]
        public int RoomId { get; set; }

        [Required(ErrorMessage = "Image URL is required.")]
        // No MaxLength — DB column is nvarchar(max). MaxLength(500) would reject base64 file uploads.
        public string ImageUrl { get; set; } = string.Empty;
    }

    public class GetRoomImagesResponse
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public List<RoomImage> Images { get; set; } = new();
    }

    public class AddRoomImageResponse
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
    }

    public class DeleteRoomImageResponse
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
    }
}
