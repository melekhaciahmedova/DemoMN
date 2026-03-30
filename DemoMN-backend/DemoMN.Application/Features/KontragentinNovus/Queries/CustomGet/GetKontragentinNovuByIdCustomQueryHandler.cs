
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.KontragentinNovus.Queries.CustomGet;

public sealed class GetKontragentinNovuByIdCustomQueryHandler(IKontragentinNovuRepository repository) : IRequestHandler<GetKontragentinNovuByIdCustomQuery, Result<object>>
{

    public async Task<Result<object>> Handle(GetKontragentinNovuByIdCustomQuery request, CancellationToken cancellationToken)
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
