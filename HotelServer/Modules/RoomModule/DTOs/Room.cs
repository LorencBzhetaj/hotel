using System.ComponentModel.DataAnnotations;

namespace Hotel.Modules.RoomModule.DTOs
{
    public class Room
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Name { get; set; } = string.Empty;

        [Required(AllowEmptyStrings = true)]   // AllowEmptyStrings keeps EF Core NOT NULL; empty string is valid for edit
        [MaxLength(2000)]
        public string Description { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string RoomType { get; set; } = string.Empty;

        [Range(1, 100000)]
        public int PricePerNight { get; set; }

        [Range(1, 50)]
        public int MaxGuests { get; set; }

        // No MaxLength here — DB column is nvarchar(max); applying MaxLength(500) would
        // reject base64 data URLs produced by the ImageUploader file picker (typically 50-500 KB).
        public string ImageUrl { get; set; } = string.Empty;

        public bool IsAvailable { get; set; } = true;
    }
}
