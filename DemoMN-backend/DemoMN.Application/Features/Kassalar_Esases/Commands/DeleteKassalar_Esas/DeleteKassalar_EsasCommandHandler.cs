using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;

namespace DemoMN.Application.Features.Kassalar_Esases.Commands.DeleteKassalar_Esas;
public sealed class DeleteKassalar_EsasCommandHandler(IKassalar_EsasRepository repository) : IRequestHandler<DeleteKassalar_EsasCommand, Result<DeleteKassalar_EsasDto>>
{
    public async Task<Result<DeleteKassalar_EsasDto>> Handle(DeleteKassalar_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteKassalar_EsasDto>.Fail("Kassalar_Esas not found");
            return Result<DeleteKassalar_EsasDto>.Ok(new DeleteKassalar_EsasDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteKassalar_EsasDto>.Fail(e.Message);
        }
    }
}