using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.GetFunksionaltesnifatmaddesi_ById;
public sealed class GetFunksionaltesnifatmaddesi_sQueryHandler(IFunksionaltesnifatmaddesi_Repository repository, IMapper mapper) : IRequestHandler<GetFunksionaltesnifatmaddesi_ByIdQuery, Result<Funksionaltesnifatmaddesi_Dto>>
{
    public async Task<Result<Funksionaltesnifatmaddesi_Dto>> Handle(GetFunksionaltesnifatmaddesi_ByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Funksionaltesnifatmaddesi_Dto>.Fail("Not found");
            return Result<Funksionaltesnifatmaddesi_Dto>.Ok(mapper.Map<Funksionaltesnifatmaddesi_Dto>(item));
        }
        catch (Exception e)
        {
            return Result<Funksionaltesnifatmaddesi_Dto>.Fail(e.Message);
        }
    }
}