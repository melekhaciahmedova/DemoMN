using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.GetTesnifatkodununkateqoriyasi_ById;
public sealed class GetTesnifatkodununkateqoriyasi_sQueryHandler(ITesnifatkodununkateqoriyasi_Repository repository, IMapper mapper) : IRequestHandler<GetTesnifatkodununkateqoriyasi_ByIdQuery, Result<Tesnifatkodununkateqoriyasi_Dto>>
{
    public async Task<Result<Tesnifatkodununkateqoriyasi_Dto>> Handle(GetTesnifatkodununkateqoriyasi_ByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Tesnifatkodununkateqoriyasi_Dto>.Fail("Not found");
            return Result<Tesnifatkodununkateqoriyasi_Dto>.Ok(mapper.Map<Tesnifatkodununkateqoriyasi_Dto>(item));
        }
        catch (Exception e)
        {
            return Result<Tesnifatkodununkateqoriyasi_Dto>.Fail(e.Message);
        }
    }
}