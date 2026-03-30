
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Queries.CustomGet;

public sealed class GetCatalog69c9533c035ef67479d606c9_EsasByIdCustomQueryHandler(ICatalog69c9533c035ef67479d606c9_EsasRepository repository) : IRequestHandler<GetCatalog69c9533c035ef67479d606c9_EsasByIdCustomQuery, Result<object>>
{

    public async Task<Result<object>> Handle(GetCatalog69c9533c035ef67479d606c9_EsasByIdCustomQuery request, CancellationToken cancellationToken)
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
