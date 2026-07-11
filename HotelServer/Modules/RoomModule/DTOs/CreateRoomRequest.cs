using System.ComponentModel.DataAnnotations;

namespace Hotel.Modules.RoomModule.DTOs
{
    public class CreateRoomRequest
    {
        [Required(ErrorMessage = "Room name is required.")]
        [MaxLength(200, ErrorMessage = "Name cannot exceed 200 characters.")]
        public string Name { get; set; } = string.Empty;

        [MaxLength(2000, ErrorMessage = "Description cannot exceed 2000 characters.")]
        public string Description { get; set; } = string.Empty;

        [Required(ErrorMessage = "Room type is required.")]
        [MaxLength(100)]
        public string RoomType { get; set; } = string.Empty;

        [Required(ErrorMessage = "Price per night is required.")]
        [Range(1, 100000, ErrorMessage = "Price must be between 1 and 100,000.")]
        public int PricePerNight { get; set; }

        [Required(ErrorMessage = "Max guests is required.")]
        [Range(1, 50, ErrorMessage = "Max guests must be between 1 and 50.")]
        public int MaxGuests { get; set; }

        // No MaxLength — DB column is nvarchar(max). MaxLength(500) would reject base64 file uploads.
        public string ImageUrl { get; set; } = string.Empty;

        public bool IsAvailable { get; set; } = true;
    }
}
