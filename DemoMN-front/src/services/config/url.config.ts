import { queryParamsBuilder } from '@/shared/utils';

const URL_CREATOR = (url = '', urlParams = {}) => {
    const params = queryParamsBuilder(urlParams);
    return `${url}${params || ''}`;
};

export const APP_URLS = {
    root: (url = '', urlParams = {}) => URL_CREATOR(url, urlParams),
    home: (url = '', urlParams = {}) => APP_URLS.root('/' + url, urlParams),
    login: (url = '', urlParams = {}) => APP_URLS.root('/login' + url, urlParams),
    budget: (url = '', urlParams = {}) => APP_URLS.root('/budget' + url, urlParams),

    departament: {
        base: (urlParams = {}) => APP_URLS.root('/departament', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/departament/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/departament/${id}`, urlParams),
    },
    mesuliyyetRolu: {
        base: (urlParams = {}) => APP_URLS.root('/mesuliyyetRolu', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/mesuliyyetRolu/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/mesuliyyetRolu/${id}`, urlParams),
    },
    melumatMenbeyi: {
        base: (urlParams = {}) => APP_URLS.root('/melumatMenbeyi', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/melumatMenbeyi/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/melumatMenbeyi/${id}`, urlParams),
    },
    medaxil: {
        base: (urlParams = {}) => APP_URLS.root('/medaxil', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/medaxil/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/medaxil/${id}`, urlParams),
    },
    mexaric: {
        base: (urlParams = {}) => APP_URLS.root('/mexaric', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/mexaric/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/mexaric/${id}`, urlParams),
    },
    herbiUcotKateqoriyasi: {
        base: (urlParams = {}) => APP_URLS.root('/herbiUcotKateqoriyasi', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/herbiUcotKateqoriyasi/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/herbiUcotKateqoriyasi/${id}`, urlParams),
    },
    fealiyyetNovu: {
        base: (urlParams = {}) => APP_URLS.root('/fealiyyetNovu', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/fealiyyetNovu/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/fealiyyetNovu/${id}`, urlParams),
    },
    teskilatiHuquqiFormalar: {
        base: (urlParams = {}) => APP_URLS.root('/teskilatiHuquqiFormalar', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/teskilatiHuquqiFormalar/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/teskilatiHuquqiFormalar/${id}`, urlParams),
    },
    bolusdurmeBazasi: {
        base: (urlParams = {}) => APP_URLS.root('/bolusdurmeBazasi', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/bolusdurmeBazasi/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/bolusdurmeBazasi/${id}`, urlParams),
    },
    dovrilik: {
        base: (urlParams = {}) => APP_URLS.root('/dovrilik', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/dovrilik/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/dovrilik/${id}`, urlParams),
    },
    vegiUcotundaDovrilik: {
        base: (urlParams = {}) => APP_URLS.root('/vegiUcotundaDovrilik', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/vegiUcotundaDovrilik/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/vegiUcotundaDovrilik/${id}`, urlParams),
    },
    muhasibatUcotundaHesablamaUsulu: {
        base: (urlParams = {}) => APP_URLS.root('/muhasibatUcotundaHesablamaUsulu', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/muhasibatUcotundaHesablamaUsulu/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/muhasibatUcotundaHesablamaUsulu/${id}`, urlParams),
    },
    ferqlerNovu: {
        base: (urlParams = {}) => APP_URLS.root('/ferqlerNovu', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/ferqlerNovu/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/ferqlerNovu/${id}`, urlParams),
    },
    cins: {
        base: (urlParams = {}) => APP_URLS.root('/cins', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/cins/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/cins/${id}`, urlParams),
    },
    kesrDereceSayi: {
        base: (urlParams = {}) => APP_URLS.root('/kesrDereceSayi', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/kesrDereceSayi/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/kesrDereceSayi/${id}`, urlParams),
    },
    hesabinNovu: {
        base: (urlParams = {}) => APP_URLS.root('/hesabinNovu', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/hesabinNovu/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/hesabinNovu/${id}`, urlParams),
    },
    nov: {
        base: (urlParams = {}) => APP_URLS.root('/nov', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/nov/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/nov/${id}`, urlParams),
    },
    kontragentinNovu: {
        base: (urlParams = {}) => APP_URLS.root('/kontragentinNovu', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/kontragentinNovu/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/kontragentinNovu/${id}`, urlParams),
    },
    fond_: {
        base: (urlParams = {}) => APP_URLS.root('/fond_', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/fond_/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/fond_/${id}`, urlParams),
    },
    funksionaltesnifatmaddesi_: {
        base: (urlParams = {}) => APP_URLS.root('/funksionaltesnifatmaddesi_', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/funksionaltesnifatmaddesi_/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/funksionaltesnifatmaddesi_/${id}`, urlParams),
    },
    budceproqramininkodlari_: {
        base: (urlParams = {}) => APP_URLS.root('/budceproqramininkodlari_', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/budceproqramininkodlari_/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/budceproqramininkodlari_/${id}`, urlParams),
    },
    tesdiqedensexslerucunrollar_: {
        base: (urlParams = {}) => APP_URLS.root('/tesdiqedensexslerucunrollar_', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/tesdiqedensexslerucunrollar_/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/tesdiqedensexslerucunrollar_/${id}`, urlParams),
    },
    inzibatitesnifat_: {
        base: (urlParams = {}) => APP_URLS.root('/inzibatitesnifat_', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/inzibatitesnifat_/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/inzibatitesnifat_/${id}`, urlParams),
    },
    teserrufatemeliyyatlari_Esas: {
        base: (urlParams = {}) => APP_URLS.root('/teserrufatemeliyyatlari_Esas', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/teserrufatemeliyyatlari_Esas/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/teserrufatemeliyyatlari_Esas/${id}`, urlParams),
    },
    tesnifatkodununkateqoriyasi_: {
        base: (urlParams = {}) => APP_URLS.root('/tesnifatkodununkateqoriyasi_', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/tesnifatkodununkateqoriyasi_/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/tesnifatkodununkateqoriyasi_/${id}`, urlParams),
    },
    vezifeler_Esas: {
        base: (urlParams = {}) => APP_URLS.root('/vezifeler_Esas', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/vezifeler_Esas/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/vezifeler_Esas/${id}`, urlParams),
    },
    bolme_: {
        base: (urlParams = {}) => APP_URLS.root('/bolme_', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/bolme_/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/bolme_/${id}`, urlParams),
    },
    filiallar_: {
        base: (urlParams = {}) => APP_URLS.root('/filiallar_', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/filiallar_/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/filiallar_/${id}`, urlParams),
    },
    fealiyyetistiqameti_Esas: {
        base: (urlParams = {}) => APP_URLS.root('/fealiyyetistiqameti_Esas', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/fealiyyetistiqameti_Esas/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/fealiyyetistiqameti_Esas/${id}`, urlParams),
    },
    kassalar_Esas: {
        base: (urlParams = {}) => APP_URLS.root('/kassalar_Esas', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/kassalar_Esas/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/kassalar_Esas/${id}`, urlParams),
    },
    muessise_Umumimelumat: {
        base: (urlParams = {}) => APP_URLS.root('/muessise_Umumimelumat', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/muessise_Umumimelumat/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/muessise_Umumimelumat/${id}`, urlParams),
    },
    catalog69c9533c035ef67479d606c9_Esas: {
        base: (urlParams = {}) => APP_URLS.root('/catalog69c9533c035ef67479d606c9_Esas', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/catalog69c9533c035ef67479d606c9_Esas/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/catalog69c9533c035ef67479d606c9_Esas/${id}`, urlParams),
    },
    catalog69c965fb035ef67479d606ca_Esas: {
        base: (urlParams = {}) => APP_URLS.root('/catalog69c965fb035ef67479d606ca_Esas', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/catalog69c965fb035ef67479d606ca_Esas/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/catalog69c965fb035ef67479d606ca_Esas/${id}`, urlParams),
    },
    senedlerintesdiqlenmesimarsrutu_ModalForm: {
        base: (urlParams = {}) => APP_URLS.root('/senedlerintesdiqlenmesimarsrutu_ModalForm', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/senedlerintesdiqlenmesimarsrutu_ModalForm/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/senedlerintesdiqlenmesimarsrutu_ModalForm/${id}`, urlParams),
    },
    valyutalar_Esas: {
        base: (urlParams = {}) => APP_URLS.root('/valyutalar_Esas', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/valyutalar_Esas/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/valyutalar_Esas/${id}`, urlParams),
    },
    bankhesablari_Esas: {
        base: (urlParams = {}) => APP_URLS.root('/bankhesablari_Esas', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/bankhesablari_Esas/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/bankhesablari_Esas/${id}`, urlParams),
    },
    imzahuququolanSexsler_Esas: {
        base: (urlParams = {}) => APP_URLS.root('/imzahuququolanSexsler_Esas', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/imzahuququolanSexsler_Esas/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/imzahuququolanSexsler_Esas/${id}`, urlParams),
    },
    kontragentler_Umumimelumat: {
        base: (urlParams = {}) => APP_URLS.root('/kontragentler_Umumimelumat', urlParams),
        create: (urlParams = {}) => APP_URLS.root('/kontragentler_Umumimelumat/create', urlParams),
        edit: (id: string | number, urlParams = {}) => APP_URLS.root(`/kontragentler_Umumimelumat/${id}`, urlParams),
    },
};
