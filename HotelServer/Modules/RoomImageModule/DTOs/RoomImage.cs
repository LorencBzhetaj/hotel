using System.ComponentModel.DataAnnotations;

namespace Hotel.Modules.RoomImageModule.DTOs
{
    public class RoomImage
    {
        [Key]
        public int Id { get; set; }
        public int RoomId { get; set; }
        public string ImageUrl { get; set; } = string.Empty;
    }
}
