using System.Globalization;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace DemoMN.Application.Common.JsonConverters;

public sealed class CustomDateOnlyConverter : JsonConverter<DateOnly>
{
    private static readonly string[] Formats =
    [
        "dd-MM-yyyy",
        "dd.MM.yyyy",
        "dd/MM/yyyy",
        "yyyy-MM-dd"
    ];

    public override DateOnly Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        var value = reader.GetString();

        if (string.IsNullOrWhiteSpace(value))
            throw new JsonException("Date value cannot be null or empty.");

        if (DateOnly.TryParseExact(
                value,
                Formats,
                CultureInfo.InvariantCulture,
                DateTimeStyles.AllowWhiteSpaces,
                out var date))
        {
            return date;
        }

        throw new JsonException($"Invalid DateOnly format: {value}");
    }

    public override void Write(Utf8JsonWriter writer, DateOnly value, JsonSerializerOptions options)
    {
        writer.WriteStringValue(value.ToString("dd-MM-yyyy"));
    }
}