
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;
        
        namespace DemoMN.Application.Features.Kassalar_Esases.Queries.CustomGet;
        
        public sealed record GetKassalar_EsasesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
