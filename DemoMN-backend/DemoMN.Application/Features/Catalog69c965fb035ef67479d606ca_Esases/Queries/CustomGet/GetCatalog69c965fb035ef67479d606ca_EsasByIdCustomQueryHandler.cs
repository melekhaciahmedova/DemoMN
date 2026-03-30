
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.CustomGet;

public sealed class GetCatalog69c965fb035ef67479d606ca_EsasByIdCustomQueryHandler(ICatalog69c965fb035ef67479d606ca_EsasRepository repository) : IRequestHandler<GetCatalog69c965fb035ef67479d606ca_EsasByIdCustomQuery, Result<object>>
{

    public async Task<Result<object>> Handle(GetCatalog69c965fb035ef67479d606ca_EsasByIdCustomQuery request, CancellationToken cancellationToken)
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
