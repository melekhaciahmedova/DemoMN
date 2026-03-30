
using System.Collections;
using System.Reflection;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.CustomGet;

public sealed class GetSenedlerintesdiqlenmesimarsrutu_ModalFormsCustomQueryHandler(ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository repository)
    : IRequestHandler<GetSenedlerintesdiqlenmesimarsrutu_ModalFormsCustomQuery, Result<PagedResult<object>>>
{
    public async Task<Result<PagedResult<object>>> Handle(
        GetSenedlerintesdiqlenmesimarsrutu_ModalFormsCustomQuery request,
        CancellationToken cancellationToken)
    {
        try
        {
            var response = await repository.GetCustomPagedAsync(
                request.QueryParams,
                request.Fields,
                cancellationToken);

            ConvertEnumFields(response);

            return Result<PagedResult<object>>.Ok(response);
        }
        catch (Exception e)
        {
            return Result<PagedResult<object>>.Fail(e.Message);
        }
    }

    private static void ConvertEnumFields(PagedResult<object> response)
    {
        if (response?.Items == null || response.Items.Count == 0)
            return;

        foreach (var item in response.Items)
        {
            ConvertObjectGraph(item, typeof(Senedlerintesdiqlenmesimarsrutu_ModalForm));
        }
    }

    private static void ConvertObjectGraph(object? rawObject, Type currentType)
    {
        if (rawObject is null)
            return;

        if (rawObject is IDictionary<string, object> dict)
        {
            ConvertDictionary(dict, currentType);
            return;
        }

        if (rawObject is IEnumerable enumerable && rawObject is not string)
        {
            foreach (var element in enumerable)
            {
                ConvertObjectGraph(element, currentType);
            }
        }
    }

    private static void ConvertDictionary(IDictionary<string, object> dict, Type currentType)
    {
        var properties = currentType
            .GetProperties(BindingFlags.Public | BindingFlags.Instance)
            .ToDictionary(p => p.Name, p => p, StringComparer.OrdinalIgnoreCase);

        var keys = dict.Keys.ToList();

        foreach (var key in keys)
        {
            if (!properties.TryGetValue(key, out var propertyInfo))
                continue;

            var propertyType = GetNonNullableType(propertyInfo.PropertyType);
            var value = dict[key];

            if (value is null)
                continue;

            if (propertyType.IsEnum)
            {
                var enumText = ConvertEnumValueToText(value, propertyType);
                if (enumText is not null)
                    dict[key] = enumText;

                continue;
            }

            if (IsSimpleType(propertyType))
                continue;

            if (value is IDictionary<string, object> childDict)
            {
                ConvertDictionary(childDict, propertyType);
                continue;
            }

            if (value is IEnumerable enumerable && value is not string)
            {
                var elementType = GetCollectionElementType(propertyInfo.PropertyType);

                foreach (var element in enumerable)
                {
                    if (element is IDictionary<string, object> elementDict)
                    {
                        ConvertDictionary(elementDict, elementType);
                    }
                    else
                    {
                        ConvertObjectGraph(element, elementType);
                    }
                }
            }
        }
    }

    private static Type GetNonNullableType(Type type)
        => Nullable.GetUnderlyingType(type) ?? type;

    private static bool IsSimpleType(Type type)
    {
        type = GetNonNullableType(type);

        return type.IsPrimitive
               || type.IsEnum
               || type == typeof(string)
               || type == typeof(decimal)
               || type == typeof(DateTime)
               || type == typeof(DateOnly)
               || type == typeof(TimeOnly)
               || type == typeof(Guid);
    }

    private static Type GetCollectionElementType(Type type)
    {
        if (type.IsArray)
            return GetNonNullableType(type.GetElementType()!);

        if (type.IsGenericType)
        {
            var args = type.GetGenericArguments();
            if (args.Length == 1)
                return GetNonNullableType(args[0]);
        }

        return typeof(object);
    }

    private static string? ConvertEnumValueToText(object rawValue, Type enumType)
    {
        try
        {
            if (rawValue is string s)
            {
                if (string.IsNullOrWhiteSpace(s))
                    return s;

                if (int.TryParse(s, out var parsedFromString))
                {
                    if (Enum.IsDefined(enumType, parsedFromString))
                        return Enum.GetName(enumType, parsedFromString);
                }

                if (Enum.TryParse(enumType, s, true, out var parsedEnumFromString))
                    return parsedEnumFromString?.ToString();

                return s;
            }

            var numericValue = rawValue switch
            {
                byte b => (int)b,
                sbyte sb => (int)sb,
                short sh => (int)sh,
                ushort ush => (int)ush,
                int i => i,
                uint ui => unchecked((int)ui),
                long l => (int)l,
                ulong ul => unchecked((int)ul),
                _ => (int?)null
            };

            if (numericValue.HasValue && Enum.IsDefined(enumType, numericValue.Value))
                return Enum.GetName(enumType, numericValue.Value);

            return rawValue.ToString();
        }
        catch
        {
            return rawValue?.ToString();
        }
    }
}
