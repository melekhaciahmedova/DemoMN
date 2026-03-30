using DemoMN.Application.Common.BaseGenerics;
using FluentValidation;
using MediatR;

namespace DemoMN.Application.Common.Behaviors;

public sealed class ValidationBehavior<TRequest, TResponse>(IEnumerable<IValidator<TRequest>> validators)
    : IPipelineBehavior<TRequest, TResponse>
    where TRequest : notnull
{
    public async Task<TResponse> Handle(
        TRequest request,
        RequestHandlerDelegate<TResponse> next,
        CancellationToken cancellationToken)
    {
        if (!validators.Any())
            return await next();

        var context = new ValidationContext<TRequest>(request);

        var validationResults = await Task.WhenAll(
            validators.Select(v => v.ValidateAsync(context, cancellationToken)));

        var failures = validationResults
            .SelectMany(r => r.Errors)
            .Where(f => f is not null)
            .ToList();

        if (failures.Count != 0)
        {
            var errorMessage = string.Join(" | ",
                failures
                    .GroupBy(f => f.PropertyName)
                    .Select(g =>
                    {
                        var fieldName = string.IsNullOrWhiteSpace(g.Key) ? "Field" : g.Key;
                        return $"{fieldName}: {string.Join(", ", g.Select(x => x.ErrorMessage).Distinct())}";
                    }));

            var responseType = typeof(TResponse);
            if (responseType.IsGenericType &&
                responseType.GetGenericTypeDefinition() == typeof(Result<>))
            {
                var failMethod = responseType.GetMethod("Fail", new[] { typeof(string) });
                if (failMethod is not null)
                    return (TResponse)failMethod.Invoke(null, new object[] { errorMessage })!;
            }

            throw new ValidationException(failures);
        }

        return await next();
    }
}