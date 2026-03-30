
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.CustomGet;

public sealed class GetTeserrufatemeliyyatlari_EsasByIdCustomQueryHandler(ITeserrufatemeliyyatlari_EsasRepository repository) : IRequestHandler<GetTeserrufatemeliyyatlari_EsasByIdCustomQuery, Result<object>>
{

    public async Task<Result<object>> Handle(GetTeserrufatemeliyyatlari_EsasByIdCustomQuery request, CancellationToken cancellationToken)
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
