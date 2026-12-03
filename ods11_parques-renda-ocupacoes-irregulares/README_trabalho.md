# Análises Espaciais sobre o ODS 11 em Curitiba/PR: Parques e Áreas Verdes, Dinâmica Demográfica e Vulnerabilidade Socioambiental

**Equipe:** Gabriel Xisto Vieira e Leonardo Osik Silva  
**ODS:** ODS 11 — Cidades e Comunidades Sustentáveis · **Meta relacionada:** Metas 11.1, 11.3, 11.5 e 11.7  
**Área de estudo e período:** Curitiba (PR), dados do IPPUC e do IBGE de 2010 até 2025  
**Mapa interativo cabeçalho de cada análise:** 

## Pergunta e ligação com o ODS

O trabalho investiga como se distribuem espacialmente os equipamentos de áreas verdes, a dinâmica de crescimento populacional, o perfil de renda e a vulnerabilidade habitacional frente à proximidade hídrica no município de Curitiba (PR). 

A análise informa o **ODS 11** (*Tornar as cidades e os assentamentos humanos inclusivos, seguros, resilientes e sustentáveis*) sob múltiplas frentes:
- **Meta 11.7:** Avalia o acesso territorial a espaços públicos e áreas verdes por meio da contagem de parques e bosques por bairro e da extensão do território situado a até 1 km desses espaços.
- **Meta 11.3:** Examina os vetores de expansão e retração populacional entre os Censos de 2010 e 2022, apoiando o planejamento urbano inclusivo e integrado.
- **Metas 11.1 e 11.5:** Cruza o crescimento demográfico com o rendimento dos responsáveis pelos domicílios e sobrepõe assentamentos precários (ocupações irregulares) às faixas de proximidade de cursos d'água, identificando áreas críticas de desigualdade socioespacial e suscetibilidade hídrica.

## Dados

| Camada ou tabela | Fonte ou link | Ano ou data de extração | Uso na análise |
| --- | --- | --- | --- |
| Divisas de Bairros e Limite Municipal | IPPUC ([geodownloads](https://ippuc.org.br/geodownloads/)) / IBGE | 2024 | Unidade de agregação territorial (75 bairros), recorte espacial e cálculo de área municipal (434,68 km²). |
| Parques e Bosques | IPPUC ([geodownloads](https://ippuc.org.br/geodownloads/)) | 2025 | Consolidação das unidades (52 parques/bosques) para contagem por bairro e geração de zonas de proximidade de 1 km. |
| Praças e Jardinetes | IPPUC ([geodownloads](https://ippuc.org.br/geodownloads/)) | 2025 | Camada complementar de contextualização (não incluída nos indicadores centrais). |
| Setores Censitários e Agregados (2010 e 2022) | IBGE | 2010 e 2022 | Mapeamento da dinâmica populacional (2.395 setores em 2010; 3.190 em 2022) e rendimento médio do responsável pelo domicílio. |
| Grade Regular de Análise (1.000 m) | Elaborada pelos autores | 2026 | Unidade espacial uniforme para interpolação areal e comparação direta entre os Censos de 2010 e 2022. |
| Salário Mínimo Vigente | Ministério da Economia / [IPEADATA](https://ipeadata.gov.br/series/MTE12_SALMIN12) | 2010 (R$ 510) e 2022 (R$ 1.212) | Normalização temporal dos valores de rendimento médio dos responsáveis pelos domicílios. |
| Ocupações Irregulares | IPPUC ([geodownloads](https://ippuc.org.br/geodownloads/)) | 2025 | Identificação de assentamentos precários para cruzamento com faixas de proximidade hídrica. |
| Hidrografia | IPPUC ([geodownloads](https://ippuc.org.br/geodownloads/)) | 2025 | Base vetorial para geração de buffers de proximidade hídrica (30 m, 50 m e 100 m). |

## Métodos e resultados

*Nota metodológica geral:* Todas as camadas foram reprojetadas para o sistema de referência **SIRGAS 2000 / UTM zona 22S (EPSG:31982)**, submetidas à correção topológica, remoção de duplicatas e recorte pelo limite municipal no QGIS (v. 3.44.11).

### Análise 1 [Abrir mapa no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_areas_verdes/) · Contagem de parques e bosques por bairro (Eixo Áreas Verdes)

- **Método e parâmetros** — Os 68 polígonos originais de parques e bosques foram dissolvidos por nome e tipo, consolidando 52 unidades. Gerou-se um ponto representativo interno (*Ponto na superfície*) para cada unidade, realizando-se a contagem espacial nos 75 bairros (`QTD_PARQUES`) com classificação em intervalos inteiros.
- **Resultado e leitura do mapa** — No **Mapa 1 (Distribuição de parques e bosques por bairro)**, observa-se a concentração de unidades em bairros específicos (como Cidade Industrial de Curitiba, Pilarzinho e Vista Alegre), enquanto 41 dos 75 bairros apresentam valor zero. Dos 52 pontos consolidados, 51 foram atribuídos internamente aos limites dos bairros utilizados (1 exceção externa na borda).

### Análise 2 [Abrir mapa no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_areas_verdes/) · Zonas de proximidade de 1 km (Eixo Áreas Verdes)

- **Método e parâmetros** — Aplicação de buffer euclidiano plano de 1.000 m a partir dos polígonos consolidados de parques e bosques, seguido de dissolução geométrica (para evitar dupla contagem nas sobreposições) e recorte pela máscara municipal.
- **Resultado e leitura do mapa** — O **Mapa 2 (Zonas de proximidade de parques e bosques)** revela que a área total abrangida pelo buffer de 1 km é de **183,41 km²**, o que corresponde a **42,19%** dos 434,68 km² do território municipal analisado, evidenciando vazios de cobertura nas porções sul e extremo oeste/leste.

### Análise 3 [Abrir mapa no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_areas_verdes/) · Percentual territorial por bairro dentro da zona de 1 km (Eixo Áreas Verdes)

- **Método e parâmetros** — Interseção da zona de proximidade unificada de 1 km com os limites dos 75 bairros, somando as áreas internas por identificador e calculando o indicador percentual `PCT_1000M = (AREA_1000M_M2 / AREA_BAIRRO_M2) × 100`.
- **Resultado e leitura do mapa** — O **Mapa 3 (Proximidade territorial por bairro)** destaca forte heterogeneidade espacial: apenas **3 bairros** possuem 100% de seu território a até 1 km de um parque ou bosque (**Vista Alegre, Centro Cívico e Bom Retiro**), ao passo que **8 bairros** registram 0% de cobertura territorial dentro dessa faixa.

### Análise 4 [Abrir mapa no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_ocupacoes_irregulares/)· Habitação precária e proximidade hídrica (Eixo Socioambiental · Metas 11.1 e 11.5)

- **Método e parâmetros** — Geração de buffers planos de **30 m, 50 m e 100 m** sobre a camada de hidrografia, dissolvendo cada faixa individualmente. Em seguida, realizou-se a interseção com os polígonos de ocupações irregulares e a agregação por região administrativa para mensurar a área e o percentual de assentamentos inseridos em cada faixa.
- **Resultado e leitura do mapa** — A leitura espacial expõe o grau de sobreposição entre assentamentos precários e fundos de vale/cursos d'água, apontando as regiões administrativas com maior concentração de domicílios em áreas suscetíveis a alagamentos e cheias.


### Análise 5 [Abrir mapa no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_dinamica_pop_2010-2022/) · Dinâmica populacional 2010–2022 (Eixo Socioambiental · Meta 11.3)

- **Método e parâmetros** — Devido à alteração da malha censitária entre 2010 e 2022, aplicou-se interpolação areal para uma grade regular de células de 1.000 m. Calculou-se o peso proporcional de cada fragmento resultante da interseção (`w = $area / area_setor`), estimando a população por célula (`pop10` e `pop22`) e a variação absoluta (`cresc_abs = pop22 - pop10`), classificada em intervalos divergentes com ponto neutro em zero.
- **Resultado e leitura do mapa** — O produto cartográfico de dinâmica populacional permite distinguir as células e bairros com adensamento demográfico recente (expansão periférica e eixos estruturais) daqueles que apresentaram estabilidade ou perda populacional na última década.  

### Análise 6 [Abrir mapa no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_crescimento_pop_e_renda/) · Crescimento populacional e renda (Eixo Socioambiental · Metas 11.3 e 11.1)

- **Método e parâmetros** — Normalização do rendimento médio do responsável pelo domicílio em salários mínimos vigentes (`renda_sm = renda_media / salário_mínimo`) e redistribuição proporcional para a grade de 1.000 m por meio dos pesos `w` da interpolação areal (`renda_media = renda_f / n_f`), além de agregação ponderada por bairro para cruzamento com a variação demográfica.
- **Resultado e leitura do mapa** — O cruzamento evidencia padrões de segregação socioespacial, permitindo diferenciar o crescimento populacional associado à verticalização em bairros centrais de maior renda da expansão horizontal em setores periféricos de menor rendimento.

## Limitações

- **Distância euclidiana e acessibilidade real:** Os buffers de 1 km (parques) e de 30–100 m (hidrografia) baseiam-se em distância em linha reta, desconsiderando barreiras físicas, rede viária caminhável, declividade, localização das portarias dos parques ou modelagem hidrológica oficial de risco de inundação.
- **Significado da área de buffer:** As zonas de 1 km não representam cobertura vegetal efetiva, pois englobam lotes urbanos, vias e edificações; da mesma forma, bairros com `QTD_PARQUES = 0` podem conter praças, jardinetes ou bordas de parques vizinhos cujo ponto representativo caiu no bairro adjacente.
- **Interpolação areal e comparabilidade censitária:** A transferência de dados dos setores censitários para a grade de 1.000 m pressupõe distribuição espacial uniforme da população dentro de cada setor, introduzindo distorções em setores extensos ou com grandes vazios urbanos.

## Produtos e créditos

- **([Relatório Técnico](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/resultados/)):** Documento estruturado segundo as normas da UFPR (disciplina GA222 – Sistemas de Informações Geográficas, orientação da Profª. Drª. Silvana Philippi Camboim).
- **Layouts Cartográficos (A4 horizontal, EPSG:31982):**
  - ([Mapa 1](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/resultados/mapa1.pdf): Distribuição de parques e bosques por bairro de Curitiba (PR).
  - ([Mapa 2](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/resultados/mapa2.pdf): Zonas de proximidade de 1 km dos parques e bosques de Curitiba (PR).
  - ([Mapa 3](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/resultados/mapa3.pdf): Percentual territorial por bairro situado até 1 km de parques e bosques.
  - ([Mapa 4](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/resultados/mapa4.pdf): Ocupações irregulares × Proximidade hídrica.
  - ([Mapa 5](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/resultados/mapa5.pdf): Dinâmica populacional (2010–2022).
  - ([Mapa 6](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/resultados/mapa6.pdf): Crescimento populacional × Renda (2010-2022);

- **Aplicação Web Interativa:** Publicada via `qgis2web` no GitHub Pages ([Mapas 1 a 3](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_areas_verdes/)), ([Mapa 4](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_ocupacoes_irregulares/)), ([mapa 5](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_dinamica_pop_2010-2022/)), ([Mapa 6](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods11_parques-renda-ocupacoes-irregulares/ODS11_crescimento_pop_e_renda/)).
- **Créditos e Licenças das Bases:** Dados vetoriais públicos disponibilizados pelo **IPPUC** (*geodownloads*) e dados censitários públicos do **IBGE**, dados de salário mínimo do **IPEADATA**, processados pelos autores com softwares livres (**QGIS** e **qgis2web**).

## Referências:

- INSTITUTO BRASILEIRO DE GEOGRAFIA E ESTATÍSTICA (IBGE). **Malhas de setores censitários e agregados por setores, Censos 2010 e 2022**. Rio de Janeiro: IBGE, 2022. Acesso em: 29 nov. 2026.
- INSTITUTO DE PESQUISA E PLANEJAMENTO URBANO DE CURITIBA (IPPUC). **Dados geográficos (geodownloads)**. Curitiba: IPPUC, s.d. Disponível em: https://ippuc.org.br/geodownloads/. Acesso em: 29 nov. 2026.
- MINISTÉRIO DA ECONOMIA / IPEADATA. **Salário mínimo vigente**. Disponível em: https://ipeadata.gov.br/series/MTE12_SALMIN12. Acesso em: 29 nov. 2026.
- NAÇÕES UNIDAS BRASIL. **Agenda 2030 para o Desenvolvimento Sustentável**. Disponível em: https://nacoesunidas.org/pos2015/agenda2030/. Acesso em: 29 nov. 2026.
- NAÇÕES UNIDAS BRASIL. **Objetivo de Desenvolvimento Sustentável 11: cidades e comunidades sustentáveis**. Disponível em: https://brasil.un.org/pt-br/sdgs/11. Acesso em: 29 nov. 2026.
- QGIS DEVELOPMENT TEAM. **QGIS Documentation: Processing algorithms e documentação do plugin qgis2web**. Disponível em: https://docs.qgis.org/. Acesso em: 29 nov. 2026.
