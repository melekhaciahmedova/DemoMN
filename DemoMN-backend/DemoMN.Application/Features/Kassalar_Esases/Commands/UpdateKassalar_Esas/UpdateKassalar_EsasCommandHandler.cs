using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.UpdateKassalar_Esas;
public sealed class UpdateKassalar_EsasCommandHandler(IKassalar_EsasRepository repository, IMapper mapper) : IRequestHandler<UpdateKassalar_EsasCommand, Result<UpdateKassalar_EsasDto>>
{
    public async Task<Result<UpdateKassalar_EsasDto>> Handle(UpdateKassalar_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateKassalar_EsasDto>.Fail("Kassalar_Esas not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateKassalar_EsasDto>(entity);
            return Result<UpdateKassalar_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateKassalar_EsasDto>.Fail(e.Message);
        }
    }
}