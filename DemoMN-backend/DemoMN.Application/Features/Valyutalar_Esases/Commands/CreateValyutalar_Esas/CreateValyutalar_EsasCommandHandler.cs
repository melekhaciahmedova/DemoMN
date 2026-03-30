using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.CreateValyutalar_Esas;
public sealed class CreateValyutalar_EsasCommandHandler(IValyutalar_EsasRepository repository, IMapper mapper) : IRequestHandler<CreateValyutalar_EsasCommand, Result<CreateValyutalar_EsasDto>>
{
    public async Task<Result<CreateValyutalar_EsasDto>> Handle(CreateValyutalar_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Valyutalar_Esas>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateValyutalar_EsasDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateValyutalar_EsasDto>(entity);
            return Result<CreateValyutalar_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateValyutalar_EsasDto>.Fail(e.Message);
        }
    }
}