using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bolme_s.Queries.GetBolme_ById;
public sealed class GetBolme_sQueryHandler(IBolme_Repository repository, IMapper mapper) : IRequestHandler<GetBolme_ByIdQuery, Result<Bolme_Dto>>
{
    public async Task<Result<Bolme_Dto>> Handle(GetBolme_ByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Bolme_Dto>.Fail("Not found");
            return Result<Bolme_Dto>.Ok(mapper.Map<Bolme_Dto>(item));
        }
        catch (Exception e)
        {
            return Result<Bolme_Dto>.Fail(e.Message);
        }
    }
}