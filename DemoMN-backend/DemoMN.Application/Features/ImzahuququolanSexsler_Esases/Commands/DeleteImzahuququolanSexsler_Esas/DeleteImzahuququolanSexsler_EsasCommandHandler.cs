using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.DeleteImzahuququolanSexsler_Esas;
public sealed class DeleteImzahuququolanSexsler_EsasCommandHandler(IImzahuququolanSexsler_EsasRepository repository) : IRequestHandler<DeleteImzahuququolanSexsler_EsasCommand, Result<DeleteImzahuququolanSexsler_EsasDto>>
{
    public async Task<Result<DeleteImzahuququolanSexsler_EsasDto>> Handle(DeleteImzahuququolanSexsler_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteImzahuququolanSexsler_EsasDto>.Fail("ImzahuququolanSexsler_Esas not found");
            return Result<DeleteImzahuququolanSexsler_EsasDto>.Ok(new DeleteImzahuququolanSexsler_EsasDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteImzahuququolanSexsler_EsasDto>.Fail(e.Message);
        }
    }
}