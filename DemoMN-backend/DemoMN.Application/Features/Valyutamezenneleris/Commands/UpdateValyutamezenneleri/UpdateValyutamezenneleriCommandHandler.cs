using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.UpdateValyutamezenneleri;
public sealed class UpdateValyutamezenneleriCommandHandler(IValyutamezenneleriRepository repository, IMapper mapper) : IRequestHandler<UpdateValyutamezenneleriCommand, Result<UpdateValyutamezenneleriDto>>
{
    public async Task<Result<UpdateValyutamezenneleriDto>> Handle(UpdateValyutamezenneleriCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateValyutamezenneleriDto>.Fail("Valyutamezenneleri not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateValyutamezenneleriDto>(entity);
            return Result<UpdateValyutamezenneleriDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateValyutamezenneleriDto>.Fail(e.Message);
        }
    }
}