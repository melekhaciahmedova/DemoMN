using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fond_s.Queries.GetFond_ById;
public sealed class GetFond_sQueryHandler(IFond_Repository repository, IMapper mapper) : IRequestHandler<GetFond_ByIdQuery, Result<Fond_Dto>>
{
    public async Task<Result<Fond_Dto>> Handle(GetFond_ByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Fond_Dto>.Fail("Not found");
            return Result<Fond_Dto>.Ok(mapper.Map<Fond_Dto>(item));
        }
        catch (Exception e)
        {
            return Result<Fond_Dto>.Fail(e.Message);
        }
    }
}