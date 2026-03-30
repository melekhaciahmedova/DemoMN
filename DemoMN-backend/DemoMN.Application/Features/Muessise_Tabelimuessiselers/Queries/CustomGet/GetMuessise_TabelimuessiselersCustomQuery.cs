
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;
        
        namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.CustomGet;
        
        public sealed record GetMuessise_TabelimuessiselersCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
