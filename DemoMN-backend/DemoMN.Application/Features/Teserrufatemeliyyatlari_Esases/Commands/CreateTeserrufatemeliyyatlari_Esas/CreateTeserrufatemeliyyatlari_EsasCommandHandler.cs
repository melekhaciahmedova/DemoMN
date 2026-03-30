using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.CreateTeserrufatemeliyyatlari_Esas;
public sealed class CreateTeserrufatemeliyyatlari_EsasCommandHandler(ITeserrufatemeliyyatlari_EsasRepository repository, IMapper mapper) : IRequestHandler<CreateTeserrufatemeliyyatlari_EsasCommand, Result<CreateTeserrufatemeliyyatlari_EsasDto>>
{
    public async Task<Result<CreateTeserrufatemeliyyatlari_EsasDto>> Handle(CreateTeserrufatemeliyyatlari_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Teserrufatemeliyyatlari_Esas>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateTeserrufatemeliyyatlari_EsasDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateTeserrufatemeliyyatlari_EsasDto>(entity);
            return Result<CreateTeserrufatemeliyyatlari_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateTeserrufatemeliyyatlari_EsasDto>.Fail(e.Message);
        }
    }
}