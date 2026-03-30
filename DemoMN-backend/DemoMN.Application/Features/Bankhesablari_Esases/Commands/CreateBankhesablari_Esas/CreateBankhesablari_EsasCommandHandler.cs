using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.CreateBankhesablari_Esas;
public sealed class CreateBankhesablari_EsasCommandHandler(IBankhesablari_EsasRepository repository, IMapper mapper) : IRequestHandler<CreateBankhesablari_EsasCommand, Result<CreateBankhesablari_EsasDto>>
{
    public async Task<Result<CreateBankhesablari_EsasDto>> Handle(CreateBankhesablari_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Bankhesablari_Esas>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateBankhesablari_EsasDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateBankhesablari_EsasDto>(entity);
            return Result<CreateBankhesablari_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateBankhesablari_EsasDto>.Fail(e.Message);
        }
    }
}