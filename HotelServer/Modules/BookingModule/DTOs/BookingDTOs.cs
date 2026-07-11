using System.ComponentModel.DataAnnotations;

namespace Hotel.Modules.BookingModule.DTOs
{
    public class CreateBookingRequest
    {
        [Required(ErrorMessage = "Room ID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "Invalid room ID.")]
        public int RoomId { get; set; }

        // Kept for backward compatibility but RoomId takes precedence
        public int? CarId { get; set; }

        [Required(ErrorMessage = "Full name is required.")]
        [MaxLength(200, ErrorMessage = "Full name cannot exceed 200 characters.")]
        public string FullName { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Invalid email format.")]
        [MaxLength(200)]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Phone number is required.")]
        [MaxLength(30, ErrorMessage = "Phone number too long.")]
        public string PhoneNumber { get; set; } = string.Empty;

        [MaxLength(1000, ErrorMessage = "Message cannot exceed 1000 characters.")]
        public string? Message { get; set; }

        public DateTime? CheckInDate { get; set; }
        public DateTime? CheckOutDate { get; set; }
    }

    public class CreateBookingResponse
    {
        public bool success { get; set; }
        public string message { get; set; } = string.Empty;
    }

    public class GetBookingResponse
    {
        public bool success { get; set; }
        public string message { get; set; } = string.Empty;
        public List<Booking> bookings { get; set; } = new();
    }

    public class ConfirmBookingRequest
    {
        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Invalid booking ID.")]
        public int BookingId { get; set; }

        [Required]
        [MaxLength(50)]
        public string Status { get; set; } = string.Empty;
    }

    public class ConfirmBookingResponse
    {
        public bool success { get; set; }
        public string message { get; set; } = string.Empty;
    }

    public class DeleteBookingResponse
    {
        public bool success { get; set; }
        public string message { get; set; } = string.Empty;
    }
}
