using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.CreateImzahuququolanSexsler_Esas;
public sealed class CreateImzahuququolanSexsler_EsasCommandHandler(IImzahuququolanSexsler_EsasRepository repository, IMapper mapper) : IRequestHandler<CreateImzahuququolanSexsler_EsasCommand, Result<CreateImzahuququolanSexsler_EsasDto>>
{
    public async Task<Result<CreateImzahuququolanSexsler_EsasDto>> Handle(CreateImzahuququolanSexsler_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<ImzahuququolanSexsler_Esas>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateImzahuququolanSexsler_EsasDto>.Fail("Insert failed");
            var dto = mapper.Map<CreateImzahuququolanSexsler_EsasDto>(entity);
            return Result<CreateImzahuququolanSexsler_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateImzahuququolanSexsler_EsasDto>.Fail(e.Message);
        }
    }
}