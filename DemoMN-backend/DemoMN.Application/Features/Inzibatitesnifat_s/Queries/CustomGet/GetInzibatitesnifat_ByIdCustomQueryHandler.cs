
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Queries.CustomGet;

public sealed class GetInzibatitesnifat_ByIdCustomQueryHandler(IInzibatitesnifat_Repository repository) : IRequestHandler<GetInzibatitesnifat_ByIdCustomQuery, Result<object>>
{

    public async Task<Result<object>> Handle(GetInzibatitesnifat_ByIdCustomQuery request, CancellationToken cancellationToken)
     {
        try
        {
            var item = await repository.GetCustomByIdAsync(request.Id, request.Fields, cancellationToken);
            return item == null ? Result<object>.Fail("Not found") : Result<object>.Ok(item);
        }
        catch (Exception e)
        {
            return Result<object>.Fail(e.Message);
        }
     }
}
