using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutamezenneleris.Queries.GetValyutamezenneleriById;
public sealed class GetValyutamezennelerisQueryHandler(IValyutamezenneleriRepository repository, IMapper mapper) : IRequestHandler<GetValyutamezenneleriByIdQuery, Result<ValyutamezenneleriDto>>
{
    public async Task<Result<ValyutamezenneleriDto>> Handle(GetValyutamezenneleriByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<ValyutamezenneleriDto>.Fail("Not found");
            return Result<ValyutamezenneleriDto>.Ok(mapper.Map<ValyutamezenneleriDto>(item));
        }
        catch (Exception e)
        {
            return Result<ValyutamezenneleriDto>.Fail(e.Message);
        }
    }
}