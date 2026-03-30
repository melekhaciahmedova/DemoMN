
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.Kassalar_Esases.Queries.CustomGet;

public sealed class GetKassalar_EsasByIdCustomQueryHandler(IKassalar_EsasRepository repository) : IRequestHandler<GetKassalar_EsasByIdCustomQuery, Result<object>>
{

    public async Task<Result<object>> Handle(GetKassalar_EsasByIdCustomQuery request, CancellationToken cancellationToken)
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
