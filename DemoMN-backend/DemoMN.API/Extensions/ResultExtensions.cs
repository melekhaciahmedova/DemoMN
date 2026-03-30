using Microsoft.AspNetCore.Mvc;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.API.Extensions;

public static class ResultExtensions
{
    public static IActionResult ToActionResult<T>(this Result<T> result)
    {
        if (result.Success) return new OkObjectResult(result);

        if (result.Message?.Contains("not found", StringComparison.OrdinalIgnoreCase) == true ||
            result.Message?.Contains("does not exist", StringComparison.OrdinalIgnoreCase) == true)
            return new NotFoundObjectResult(result);

        return new BadRequestObjectResult(result);
    }

    public static IActionResult ToActionResult<T>(this Result<T> result, Func<T, IActionResult> onSuccess)
    {
        if (result.Success && result.Data != null) return onSuccess(result.Data);

        return result.ToActionResult();
    }
}
