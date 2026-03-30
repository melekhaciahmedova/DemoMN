using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;

namespace DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.DeleteKontragentler_Umumimelumat;
public sealed class DeleteKontragentler_UmumimelumatCommandHandler(IKontragentler_UmumimelumatRepository repository) : IRequestHandler<DeleteKontragentler_UmumimelumatCommand, Result<DeleteKontragentler_UmumimelumatDto>>
{
    public async Task<Result<DeleteKontragentler_UmumimelumatDto>> Handle(DeleteKontragentler_UmumimelumatCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteKontragentler_UmumimelumatDto>.Fail("Kontragentler_Umumimelumat not found");
            return Result<DeleteKontragentler_UmumimelumatDto>.Ok(new DeleteKontragentler_UmumimelumatDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteKontragentler_UmumimelumatDto>.Fail(e.Message);
        }
    }
}