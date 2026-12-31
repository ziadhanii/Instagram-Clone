# Instagram Clone
**Live:** https://insta-clone.runasp.net/

**Demo login:** `demo@ziadhanii.dev` / `Demo@12345` — sign in and browse the feed, or create your own account.

A full-stack Instagram-inspired social media web application built with ASP.NET Core 10 MVC. It supports posts, reels, stories, likes, comments, follows/follow requests, user blocking, real-time chat, notifications, content reporting, and account verification via Stripe.

## Technologies Used

- **Backend:** ASP.NET Core 10 MVC (`.NET 10.0`), C#
- **Database & ORM:** SQL Server, Entity Framework Core 10 (with Lazy Loading Proxies)
- **Authentication:** ASP.NET Core Identity, Google OAuth (`Microsoft.AspNetCore.Authentication.Google`)
- **Real-Time Communication:** SignalR (`Hubs/` & `wwwroot/js/chat.js`)
- **Payments & Verification:** Stripe (`Stripe.net`)
- **Object Mapping:** AutoMapper
- **Frontend:** Razor Views, Bootstrap, jQuery, Vanilla JavaScript, CSS

## Project Structure

- `InstagramClone.slnx` — Solution file
- `InstagramClone/` — Main ASP.NET Core MVC project
  - `Controllers/` — MVC controllers (`Account`, `Admin`, `Block`, `Chat`, `Error`, `Follow`, `Home`, `Notification`, `Post`, `PostInteractions`, `Reports`, `Stories`, `Verification`)
  - `Data/` — `ApplicationDbContext` and Entity Framework Core entity configurations
  - `Hubs/` — SignalR hubs for real-time messaging
  - `Models/` & `ViewModels/` — Domain models and view models
  - `Repositories/` & `Services/` — Data access and business logic layers
  - `Views/` & `wwwroot/` — Razor views, static assets, CSS, and JS

## Getting Started

1. **Prerequisites:**
   - [.NET 10 SDK](https://dotnet.microsoft.com/download)
   - SQL Server (or SQL Server LocalDB)

2. **Configure Settings:**
   Update `InstagramClone/appsettings.json` (or use User Secrets) with your SQL Server connection string, Google OAuth credentials, and Stripe keys.

3. **Apply Migrations & Run:**
   ```bash
   cd InstagramClone
   dotnet ef database update
   dotnet run
   ```
