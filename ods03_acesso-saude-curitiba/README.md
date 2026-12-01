# Acesso aos serviços públicos de saúde em Curitiba (PR)

**Equipe:** Victor Soares Martins (Engenharia Cartográfica e de Agrimensura, UFPR)  
**ODS 3:** Saúde e Bem-Estar  
**Meta relacionada:** [3.8, cobertura universal de saúde e acesso a serviços de saúde essenciais](https://brasil.un.org/pt-br/sdgs/3)  
**Área de estudo e período:** Curitiba (PR), 3.190 setores censitários e 75 bairros; população do Censo 2022; unidades de saúde e rede viária extraídas em novembro de 2026  
**Mapa interativo:** [Abrir mapa no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods03_acesso-saude-curitiba/), [arquivo de entrada da exportação](index.html)

## Pergunta e ligação com o ODS

A população de Curitiba tem bom acesso espacial aos serviços públicos de saúde? Para responder, a pergunta geral foi dividida em três perguntas operacionais. Quantas pessoas residiam, em 2022, a até 500 m, 1 km e 2 km de uma Unidade Básica de Saúde (UBS)? Qual população fica associada a cada Unidade de Pronto Atendimento (UPA) quando se mede a distância em linha reta e pela rede viária? Em quais áreas se somam distância aos serviços, maior demanda e maior vulnerabilidade social?

A meta 3.8 trata da cobertura universal de saúde, o que inclui o acesso a serviços essenciais de qualidade. No SUS, a UBS é a porta de entrada da Atenção Primária e deve estar perto de onde as pessoas vivem (Política Nacional de Atenção Básica, Portaria nº 2.436/2017). As UPAs funcionam 24 horas e formam uma rede menor e mais espaçada. A distância entre a moradia e a unidade é uma das dimensões do acesso, e é essa dimensão que o trabalho mede.

## Dados

| Camada ou tabela | Fonte ou link | Ano ou data de extração | Uso na análise |
| --- | --- | --- | --- |
| Malha de setores censitários com atributos (população residente `v0001`, média de moradores por domicílio `v0005`, tipo de setor `CD_TIPO`) | IBGE, Censo Demográfico 2022 ([agregados por setores censitários](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios/)) | Publicação de 2024 e 2025; baixado em 14/11/2026 | Unidade de análise, população, densidade, limites de bairro (dissolução) e setores de favelas e comunidades urbanas |
| População por faixa de idade por setor | IBGE, Censo Demográfico 2022, tema Demografia | Baixado em 14/11/2026 | Caracterização da população |
| Unidades Básicas de Saúde (108 pontos) | [OpenStreetMap](https://www.openstreetmap.org), Overpass API | Extraído em 13/11/2026 | Análises 1 e 3; conferido com as 109 unidades informadas pela Prefeitura |
| Unidades de Pronto Atendimento (9 pontos) | OpenStreetMap e lista da [Prefeitura de Curitiba](https://www.curitiba.pr.gov.br) | Conferido em 13/11/2026 | Análises 2 e 3 |
| Rede viária (6,2 mil km de vias, 154.975 nós) | OpenStreetMap, Overpass API | Extraído em 14/11/2026 | Distância pela rede e alocação às unidades |
| Municípios da Região Metropolitana e estados do Brasil | IBGE, [malhas territoriais](https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais.html) | Acesso em 30/11/2026 | Contexto e mapa de localização |

Todas as camadas foram reprojetadas para SIRGAS 2000 / UTM 22S (EPSG:31982). As sobreposições foram feitas em uma grade de 10 m: cada célula recebeu o setor em que está contida e uma parcela da população do setor proporcional à área (interpolação por área, P̂ = P × A(setor ∩ zona) / A(setor)). O processamento foi feito em Python (NumPy, SciPy, Matplotlib) reproduzindo as ferramentas equivalentes do QGIS.

## Métodos e resultados

### Análise 1: População por faixa de distância às UBS

- **Método e parâmetros:** buffers de 500 m, 1 km e 2 km em torno das 108 UBS, dissolvidos e transformados em anéis exclusivos (até 500 m, 500 m a 1 km, 1 a 2 km, acima de 2 km), cruzados com os setores por interpolação por área (QGIS: Buffers em anéis múltiplos, Dissolver, Interseção). Para medir o efeito do traçado das ruas, a mesma pergunta foi respondida com a distância pela rede viária (área de serviço). Como apoio, a densidade das UBS foi estimada pelo Mapa de Calor (Kernel quártico) com raios de 500 m, 1 km e 2 km.
- **Resultado e leitura do mapa:** abra o **Mapa 1. Cobertura das UBS**. Em linha reta, 538.512 pessoas (30,4%) moram a até 500 m de uma UBS e 1.260.895 (71,1%) a até 1 km; 512.824 pessoas (28,9%) estão a mais de 1 km, 55.950 delas a mais de 2 km. As faixas em laranja aparecem no extremo sul, no noroeste e no centro, onde bairros populosos como Portão, Água Verde e Cristo Rei concentram muitos moradores além de 1 km. Pela rede viária, a população a até 1 km cai para 48,1%, e a distância média ponderada pela população sobe de 820 m para 1.162 m. A dissolução é indispensável: somando os buffers de 1 km sem dissolver, o total chega a 1.934.152 pessoas, mais que a população do município. Clique em um bairro para ver quantos moradores estão a mais de 1 km.

### Análise 2: Áreas de influência das UPAs

- **Método e parâmetros:** polígonos de Voronoi das 9 UPAs cruzados com os setores. A mesma divisão foi refeita pela rede viária: o grafo do OpenStreetMap (custo = comprimento em metros, vias bidirecionais) foi percorrido pelo algoritmo de Dijkstra com as 9 UPAs como origens simultâneas, e cada célula foi ligada ao nó mais próximo, somando o trecho em linha reta até a via. O mesmo cálculo indicou a UPA mais próxima de cada UBS.
- **Resultado e leitura do mapa:** abra o **Mapa 2. Áreas de influência das UPAs**. As cores mostram a alocação pela rede e a linha tracejada mostra os limites de Voronoi. A carga é desigual: a UPA Boa Vista fica com 355.181 habitantes e a UPA CIC com 101.048. Só 70.296 pessoas (4,0%) trocam de UPA entre os dois métodos, mas a distância média pela rede (3,5 km) é 26% maior que em linha reta (2,8 km), e 21,8% da população mora a mais de 5 km de uma UPA pela rede. A maior distância é de 12,6 km, na área da UPA Campo Comprido (Santa Felicidade e Lamenha Pequena). Clique em uma UPA para ver a população e as distâncias.

| UPA | População pela rede | Distância média pela rede | Distância máxima pela rede |
| --- | ---: | ---: | ---: |
| Boa Vista | 355.181 | 4,5 km | 9,8 km |
| Sítio Cercado | 246.041 | 2,8 km | 11,5 km |
| Campo Comprido | 242.626 | 4,7 km | 12,6 km |
| Boqueirão | 205.158 | 3,6 km | 8,3 km |
| Cajuru | 198.544 | 3,1 km | 7,3 km |
| Fazendinha | 192.841 | 3,5 km | 7,0 km |
| Pinheirinho | 116.301 | 2,5 km | 5,9 km |
| Tatuquara | 115.978 | 2,8 km | 11,9 km |
| CIC | 101.048 | 2,3 km | 6,9 km |

### Análise 3: Áreas prioritárias e agrupamentos

- **Método e parâmetros:** álgebra de mapas com quatro critérios reclassificados em notas de 0 a 10, em que a nota alta indica maior prioridade. C1, distância à UBS pela rede: até 500 m = 0; 500 m a 1 km = 3; 1 a 1,5 km = 6; 1,5 a 2 km = 8; acima de 2 km = 10. C2, distância à UPA pela rede: até 2 km = 0; 2 a 4 km = 3; 4 a 6 km = 6; 6 a 8 km = 8; acima de 8 km = 10. C3, densidade demográfica do setor em 10 quantis. C4, vulnerabilidade social: setores de favelas e comunidades urbanas do IBGE = 10 e, nos demais, quantis da média de moradores por domicílio = 1 a 9 (o Censo 2022 ainda não publicou renda por setor). Índice = (C1 + C2 + C3 + C4) / 4, em cinco classes. Estatística zonal por setor (mapa) e média ponderada pela população por bairro. I de Moran global e LISA por bairro, contiguidade por limite compartilhado, 999 permutações, p < 0,05.
- **Resultado e leitura do mapa:** abra o **Mapa 3. Áreas prioritárias**. A classe muito alta, em vermelho, reúne 98.924 pessoas (5,6%) e forma dois conjuntos: o extremo sul (Caximba, Ganchinho e Umbará), onde a distância se soma às favelas e comunidades urbanas, que abrigam 88% dos moradores da Caximba; e o noroeste (Lamenha Pequena, São João e Santa Felicidade), longe das UPAs e com UBS mais espaçadas. O índice por bairro tem autocorrelação espacial positiva (I = 0,242; p = 0,002; valor esperado −0,014). Os cinco bairros Alto-Alto, com contorno preto grosso, são Santa Felicidade, Cascatinha, Vista Alegre, Pilarzinho e Alto da Rua XV; os dez Baixo-Baixo ficam no eixo sul e na CIC. Clique em um bairro para ver o índice médio e a classe LISA.

## Limitações

A distância pela rede considera apenas o comprimento das vias, sem velocidade, declividade, sentido de circulação ou transporte coletivo. A população foi tratada como uniforme dentro de cada setor censitário, e os resultados dependem da escala dos setores e dos bairros (problema da unidade de área modificável). Os dados do OpenStreetMap podem estar incompletos em algumas áreas, embora o número de UBS (108) seja muito próximo do informado pela Prefeitura (109). O índice de prioridade usa pesos iguais e não considera a capacidade de atendimento das unidades nem a população coberta por planos de saúde privados, o que pesa nos bairros centrais. A vulnerabilidade foi representada pelas favelas e comunidades urbanas e pelo adensamento domiciliar porque não há dados de renda por setor no Censo 2022. Com apenas 75 bairros, o LISA tem poucos vizinhos por unidade e deve ser lido junto com o mapa por setor.

## Produtos e créditos

- Mapa interativo: [index.html](index.html), em Leaflet no formato de exportação do qgis2web (pastas `css`, `js`, `data` e `legend`). Para testar localmente, extraia a pasta completa e abra o `index.html`; o mapa de fundo do OpenStreetMap precisa de internet.
- Mapas em A4 (PDF, escala 1:200.000): [Mapa 1, Cobertura das UBS](mapa1-cobertura-ubs.pdf); [Mapa 2, Influência das UPAs](mapa2-influencia-upas.pdf); [Mapa 3, Áreas prioritárias](mapa3-areas-prioritarias.pdf)
- Relatório técnico (modelo UFPR): [Relatório em PDF](relatorio-tecnico.pdf)
- Créditos: dados do IBGE (Censo Demográfico 2022); dados © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright), licença ODbL; Prefeitura Municipal de Curitiba; [Leaflet](LICENSE-Leaflet.txt) (licença BSD-2). As camadas publicadas contêm apenas totais por bairro e localização de unidades públicas de saúde, sem dados pessoais.
