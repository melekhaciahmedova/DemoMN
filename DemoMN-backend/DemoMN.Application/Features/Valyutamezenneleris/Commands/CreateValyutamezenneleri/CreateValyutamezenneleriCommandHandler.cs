using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.CreateValyutamezenneleri;
public sealed class CreateValyutamezenneleriCommandHandler(IValyutamezenneleriRepository repository, IMapper mapper) : IRequestHandler<CreateValyutamezenneleriCommand, Result<CreateValyutamezenneleriDto>>
{
    public async Task<Result<CreateValyutamezenneleriDto>> Handle(CreateValyutamezenneleriCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Valyutamezenneleri>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateValyutamezenneleriDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateValyutamezenneleriDto>(entity);
            return Result<CreateValyutamezenneleriDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateValyutamezenneleriDto>.Fail(e.Message);
        }
    }
}