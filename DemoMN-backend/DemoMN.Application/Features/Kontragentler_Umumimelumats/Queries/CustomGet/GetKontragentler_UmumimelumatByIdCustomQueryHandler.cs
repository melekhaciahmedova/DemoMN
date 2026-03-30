
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.CustomGet;

public sealed class GetKontragentler_UmumimelumatByIdCustomQueryHandler(IKontragentler_UmumimelumatRepository repository) : IRequestHandler<GetKontragentler_UmumimelumatByIdCustomQuery, Result<object>>
{

    public async Task<Result<object>> Handle(GetKontragentler_UmumimelumatByIdCustomQuery request, CancellationToken cancellationToken)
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
