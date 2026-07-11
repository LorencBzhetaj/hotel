using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using Hotel.Modules.EmailModule.Application.Interfaces;

namespace Hotel.Modules.EmailModule.Application.Services
{
    public class EmailService : IEmailService
    {
        private readonly IConfiguration _config;

        public EmailService(IConfiguration config)
        {
            _config = config;
        }

        public async Task SendBookingConfirmationAsync(
            string toEmail,
            string guestName,
            string roomName,
            string roomType,
            string checkInDate,
            string checkOutDate,
            int guests,
            int pricePerNight)
        {
            var emailSettings = _config.GetSection("Email");

            // Calculate nights
            int nights = 1;
            if (DateTime.TryParse(checkInDate, out var cin) && DateTime.TryParse(checkOutDate, out var cout))
                nights = Math.Max(1, (cout - cin).Days);

            int totalPrice = pricePerNight * nights;

            var htmlBody = BuildHtmlEmail(guestName, roomName, roomType, checkInDate, checkOutDate, guests, pricePerNight, nights, totalPrice);

            var message = new MimeMessage();
            message.From.Add(new MailboxAddress(emailSettings["SenderName"], emailSettings["SenderEmail"]));
            message.To.Add(new MailboxAddress(guestName, toEmail));
            message.Subject = $"✅ Booking Confirmed — {roomName} | LuxStay Hotel";

            var bodyBuilder = new BodyBuilder { HtmlBody = htmlBody };
            message.Body = bodyBuilder.ToMessageBody();

            using var client = new SmtpClient();
            await client.ConnectAsync(
                emailSettings["SmtpHost"],
                int.Parse(emailSettings["SmtpPort"]!),
                SecureSocketOptions.StartTls);

            await client.AuthenticateAsync(emailSettings["Username"], emailSettings["Password"]);
            await client.SendAsync(message);
            await client.DisconnectAsync(true);
        }

        private static string BuildHtmlEmail(
            string guestName, string roomName, string roomType,
            string checkIn, string checkOut, int guests,
            int pricePerNight, int nights, int totalPrice)
        {
            return $@"
<!DOCTYPE html>
<html lang=""en"">
<head>
  <meta charset=""UTF-8"" />
  <meta name=""viewport"" content=""width=device-width, initial-scale=1.0"" />
  <title>Booking Confirmed</title>
</head>
<body style=""margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;"">

  <table width=""100%"" cellpadding=""0"" cellspacing=""0"" style=""background:#f3f4f6;padding:40px 16px;"">
    <tr><td align=""center"">
      <table width=""600"" cellpadding=""0"" cellspacing=""0"" style=""background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);"">

        <!-- Header -->
        <tr>
          <td style=""background:#d97706;padding:36px 48px;"">
            <table width=""100%"" cellpadding=""0"" cellspacing=""0"">
              <tr>
                <td>
                  <span style=""font-size:24px;font-weight:900;color:#ffffff;letter-spacing:-0.5px;"">Lux<span style=""color:#fef3c7;"">Stay</span></span>
                  <p style=""margin:4px 0 0;font-size:12px;color:#fef3c7;letter-spacing:0.1em;text-transform:uppercase;"">Hotel &amp; Suites</p>
                </td>
                <td align=""right"">
                  <div style=""background:rgba(255,255,255,0.2);border-radius:50%;width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;"">
                    <span style=""font-size:22px;"">✓</span>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Greeting -->
        <tr>
          <td style=""padding:40px 48px 0;"">
            <h1 style=""margin:0 0 8px;font-size:26px;font-weight:800;color:#111827;letter-spacing:-0.5px;"">
              Your booking is confirmed!
            </h1>
            <p style=""margin:0;font-size:15px;color:#6b7280;line-height:1.6;"">
              Dear <strong style=""color:#111827;"">{guestName}</strong>, we're delighted to confirm your reservation at LuxStay Hotel.
              We look forward to welcoming you!
            </p>
          </td>
        </tr>

        <!-- Booking summary card -->
        <tr>
          <td style=""padding:32px 48px 0;"">
            <div style=""background:#fffbeb;border:1px solid #fde68a;border-radius:16px;padding:28px;"">
              <p style=""margin:0 0 20px;font-size:11px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:#d97706;"">Booking Summary</p>

              <table width=""100%"" cellpadding=""0"" cellspacing=""0"">
                <tr>
                  <td style=""padding-bottom:14px;"">
                    <p style=""margin:0;font-size:12px;color:#9ca3af;font-weight:500;"">ROOM</p>
                    <p style=""margin:4px 0 0;font-size:16px;font-weight:700;color:#111827;"">{roomName}</p>
                    <span style=""display:inline-block;margin-top:4px;background:#d97706;color:#fff;font-size:11px;font-weight:600;padding:2px 10px;border-radius:99px;"">{roomType}</span>
                  </td>
                </tr>
                <tr>
                  <td style=""border-top:1px solid #fde68a;padding:14px 0;"">
                    <table width=""100%"" cellpadding=""0"" cellspacing=""0"">
                      <tr>
                        <td width=""50%"">
                          <p style=""margin:0;font-size:12px;color:#9ca3af;font-weight:500;"">CHECK-IN</p>
                          <p style=""margin:4px 0 0;font-size:15px;font-weight:700;color:#111827;"">{checkIn}</p>
                          <p style=""margin:2px 0 0;font-size:12px;color:#6b7280;"">From 14:00</p>
                        </td>
                        <td width=""50%"">
                          <p style=""margin:0;font-size:12px;color:#9ca3af;font-weight:500;"">CHECK-OUT</p>
                          <p style=""margin:4px 0 0;font-size:15px;font-weight:700;color:#111827;"">{checkOut}</p>
                          <p style=""margin:2px 0 0;font-size:12px;color:#6b7280;"">Until 12:00</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style=""border-top:1px solid #fde68a;padding:14px 0;"">
                    <table width=""100%"" cellpadding=""0"" cellspacing=""0"">
                      <tr>
                        <td width=""50%"">
                          <p style=""margin:0;font-size:12px;color:#9ca3af;font-weight:500;"">GUESTS</p>
                          <p style=""margin:4px 0 0;font-size:15px;font-weight:700;color:#111827;"">{guests} guest{(guests > 1 ? "s" : "")}</p>
                        </td>
                        <td width=""50%"">
                          <p style=""margin:0;font-size:12px;color:#9ca3af;font-weight:500;"">NIGHTS</p>
                          <p style=""margin:4px 0 0;font-size:15px;font-weight:700;color:#111827;"">{nights} night{(nights > 1 ? "s" : "")}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style=""border-top:1px solid #fde68a;padding-top:14px;"">
                    <table width=""100%"" cellpadding=""0"" cellspacing=""0"">
                      <tr>
                        <td>
                          <p style=""margin:0;font-size:13px;color:#6b7280;"">€{pricePerNight} × {nights} night{(nights > 1 ? "s" : "")}</p>
                        </td>
                        <td align=""right"">
                          <p style=""margin:0;font-size:22px;font-weight:900;color:#d97706;"">€{totalPrice}</p>
                          <p style=""margin:0;font-size:11px;color:#9ca3af;"">Total estimated</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </div>
          </td>
        </tr>

        <!-- What to expect -->
        <tr>
          <td style=""padding:32px 48px 0;"">
            <p style=""margin:0 0 16px;font-size:15px;font-weight:700;color:#111827;"">What to expect</p>
            <table width=""100%"" cellpadding=""0"" cellspacing=""0"">
              {BuildExpectationRow("🏨", "World-class amenities", "Enjoy our pool, spa, fitness centre, and gourmet restaurant.")}
              {BuildExpectationRow("🛎", "24/7 concierge", "Our team is available around the clock for anything you need.")}
              {BuildExpectationRow("📍", "Prime location", "Steps from the city's top attractions, dining, and transport.")}
            </table>
          </td>
        </tr>

        <!-- Contact info -->
        <tr>
          <td style=""padding:32px 48px 0;"">
            <div style=""background:#f9fafb;border-radius:14px;padding:20px 24px;"">
              <p style=""margin:0 0 10px;font-size:13px;font-weight:700;color:#111827;"">Need to make changes?</p>
              <p style=""margin:0;font-size:13px;color:#6b7280;line-height:1.6;"">
                Call us anytime at <a href=""tel:+355697536334"" style=""color:#d97706;font-weight:600;text-decoration:none;"">+355 69 753 6334</a>
                or email <a href=""mailto:reservations@luxstay.al"" style=""color:#d97706;font-weight:600;text-decoration:none;"">reservations@luxstay.al</a>
              </p>
            </div>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style=""padding:32px 48px 40px;"">
            <p style=""margin:0;font-size:13px;color:#9ca3af;line-height:1.6;"">
              Thank you for choosing LuxStay. We can't wait to host you.<br/>
              <strong style=""color:#d97706;"">— The LuxStay Team</strong>
            </p>
            <p style=""margin:24px 0 0;font-size:11px;color:#d1d5db;"">
              LuxStay Hotel · Rruga e Durrësit 45, Tiranë, Albania · info@luxstay.al
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>

</body>
</html>";
        }

        private static string BuildExpectationRow(string emoji, string title, string desc) => $@"
              <tr>
                <td style=""padding:10px 0;border-bottom:1px solid #f3f4f6;"">
                  <table cellpadding=""0"" cellspacing=""0"">
                    <tr>
                      <td style=""width:36px;font-size:20px;vertical-align:top;padding-top:2px;"">{emoji}</td>
                      <td style=""padding-left:12px;"">
                        <p style=""margin:0;font-size:13px;font-weight:600;color:#111827;"">{title}</p>
                        <p style=""margin:2px 0 0;font-size:12px;color:#6b7280;"">{desc}</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>";
    }
}
