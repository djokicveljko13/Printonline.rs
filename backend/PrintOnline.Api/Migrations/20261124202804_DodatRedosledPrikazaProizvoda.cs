using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PrintOnline.Api.Migrations
{
    /// <inheritdoc />
    public partial class DodatRedosledPrikazaProizvoda : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "RedosledPrikaza",
                table: "Proizvodi",
                type: "integer",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "RedosledPrikaza",
                table: "Proizvodi");
        }
    }
}
