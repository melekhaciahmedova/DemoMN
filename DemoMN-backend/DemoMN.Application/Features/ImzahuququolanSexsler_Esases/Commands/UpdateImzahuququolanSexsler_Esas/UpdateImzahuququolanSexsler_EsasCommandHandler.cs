using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.UpdateImzahuququolanSexsler_Esas;
public sealed class UpdateImzahuququolanSexsler_EsasCommandHandler(IImzahuququolanSexsler_EsasRepository repository, IMapper mapper) : IRequestHandler<UpdateImzahuququolanSexsler_EsasCommand, Result<UpdateImzahuququolanSexsler_EsasDto>>
{
    public async Task<Result<UpdateImzahuququolanSexsler_EsasDto>> Handle(UpdateImzahuququolanSexsler_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateImzahuququolanSexsler_EsasDto>.Fail("ImzahuququolanSexsler_Esas not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateImzahuququolanSexsler_EsasDto>(entity);
            return Result<UpdateImzahuququolanSexsler_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateImzahuququolanSexsler_EsasDto>.Fail(e.Message);
        }
    }
}