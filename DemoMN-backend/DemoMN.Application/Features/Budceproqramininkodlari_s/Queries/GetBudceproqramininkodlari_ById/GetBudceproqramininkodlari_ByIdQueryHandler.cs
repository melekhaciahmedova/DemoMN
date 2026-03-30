using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.GetBudceproqramininkodlari_ById;
public sealed class GetBudceproqramininkodlari_sQueryHandler(IBudceproqramininkodlari_Repository repository, IMapper mapper) : IRequestHandler<GetBudceproqramininkodlari_ByIdQuery, Result<Budceproqramininkodlari_Dto>>
{
    public async Task<Result<Budceproqramininkodlari_Dto>> Handle(GetBudceproqramininkodlari_ByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Budceproqramininkodlari_Dto>.Fail("Not found");
            return Result<Budceproqramininkodlari_Dto>.Ok(mapper.Map<Budceproqramininkodlari_Dto>(item));
        }
        catch (Exception e)
        {
            return Result<Budceproqramininkodlari_Dto>.Fail(e.Message);
        }
    }
}