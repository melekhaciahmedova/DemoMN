using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.UpdateVezifeler_Esas;
public sealed class UpdateVezifeler_EsasCommandHandler(IVezifeler_EsasRepository repository, IMapper mapper) : IRequestHandler<UpdateVezifeler_EsasCommand, Result<UpdateVezifeler_EsasDto>>
{
    public async Task<Result<UpdateVezifeler_EsasDto>> Handle(UpdateVezifeler_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateVezifeler_EsasDto>.Fail("Vezifeler_Esas not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateVezifeler_EsasDto>(entity);
            return Result<UpdateVezifeler_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateVezifeler_EsasDto>.Fail(e.Message);
        }
    }
}