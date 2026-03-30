using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Filiallar_s.Queries.GetFiliallar_ById;
public sealed class GetFiliallar_sQueryHandler(IFiliallar_Repository repository, IMapper mapper) : IRequestHandler<GetFiliallar_ByIdQuery, Result<Filiallar_Dto>>
{
    public async Task<Result<Filiallar_Dto>> Handle(GetFiliallar_ByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Filiallar_Dto>.Fail("Not found");
            return Result<Filiallar_Dto>.Ok(mapper.Map<Filiallar_Dto>(item));
        }
        catch (Exception e)
        {
            return Result<Filiallar_Dto>.Fail(e.Message);
        }
    }
}