
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;
        
        namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.CustomGet;
        
        public sealed record GetSenedlerintesdiqlenmesimarsrutu_ModalFormsCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
