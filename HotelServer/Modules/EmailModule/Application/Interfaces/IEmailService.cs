namespace Hotel.Modules.EmailModule.Application.Interfaces
{
    public interface IEmailService
    {
        Task SendBookingConfirmationAsync(
            string toEmail,
            string guestName,
            string roomName,
            string roomType,
            string checkInDate,
            string checkOutDate,
            int guests,
            int pricePerNight
        );
    }
}
