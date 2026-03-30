
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.CustomGet;

public sealed class GetMuessise_TabelimuessiselerByIdCustomQueryHandler(IMuessise_TabelimuessiselerRepository repository) : IRequestHandler<GetMuessise_TabelimuessiselerByIdCustomQuery, Result<object>>
{

    public async Task<Result<object>> Handle(GetMuessise_TabelimuessiselerByIdCustomQuery request, CancellationToken cancellationToken)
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
