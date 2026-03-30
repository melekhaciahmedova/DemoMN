
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.CustomGet;

public sealed class GetTesnifatkodununkateqoriyasi_ByIdCustomQueryHandler(ITesnifatkodununkateqoriyasi_Repository repository) : IRequestHandler<GetTesnifatkodununkateqoriyasi_ByIdCustomQuery, Result<object>>
{

    public async Task<Result<object>> Handle(GetTesnifatkodununkateqoriyasi_ByIdCustomQuery request, CancellationToken cancellationToken)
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
