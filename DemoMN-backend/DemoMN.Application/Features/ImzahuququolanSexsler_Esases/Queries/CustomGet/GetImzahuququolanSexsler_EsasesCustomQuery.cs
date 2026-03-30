
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;
        
        namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.CustomGet;
        
        public sealed record GetImzahuququolanSexsler_EsasesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
