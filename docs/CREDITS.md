# Credits
| What | Source | Licence |
|---|---|---|
| Heights around each place (`near.bin`, `far.bin`) | [Copernicus DEM GLO-30](https://registry.opendata.aws/copernicus-dem/). © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved | free to use with this notice |
| Mount Erciyes and Mount Hasan beyond Derinkuyu (`derinkuyu/peaks.bin`) | Copernicus DEM GLO-30, as above, thinned by `scripts/data/peaks.py`. © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved | free to use with this notice |
| Colour of the ground around each place (`near.jpg`, `far.jpg`) | Contains modified [Copernicus Sentinel-2](https://registry.opendata.aws/sentinel-2-l2a-cogs/) data, 2019 to 2025. At Stonehenge, modern roads and fields are painted out. At Ħal Saflieni, modern towns are repainted as scrub by `scripts/data/garrigue.py`. At Newgrange, greenhouses and bare fields are recoloured. At Nan Madol, about 70 passes from 2019 to 2025 are laid over each other to see through the cloud, the last cloud on the mountains is painted as forest, and the deep sea is one blue. Round Gunung Padang, clouds are painted out. Round Serpent Mound, modern fields and roads are painted as woods | free to use with this notice |
| Bare ground at Serpent Mound, and the snake itself (`serpent-mound/near.bin`, `far.bin`, `bluff.bin`, `serpent.bin`), and the lines of the Newark model | US Geological Survey, [3D Elevation Program](https://www.usgs.gov/3d-elevation-program/about-3dep-products-services): 1 metre model `OH_Statewide_Phase3_2021_B21` and `Phase2_2020_B20`, and the 1/3 arc-second model; cut and separated by `scripts/data/serpent.py` | public domain (US government work) |
| Land and sea floor on the globe | [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), from SRTM, GMTED2010, ETOPO1 and [others](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) | open, with notice |
| Ice sheets at their greatest | Shao et al. (2024), [doi:10.5281/zenodo.14506525](https://doi.org/10.5281/zenodo.14506525), reduced and smoothed in Somnium, edge softened again here | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Earth's colour and clouds on the globe | [Solar System Scope](https://www.solarsystemscope.com/textures/), based on NASA imagery | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Stars | [HYG database v4.1](https://github.com/astronexus/HYG-Database), David Nash, by way of [Somnium](https://github.com/pkaeding/somnium) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Constellation figures | [Stellarium](https://github.com/Stellarium/stellarium) "modern" sky culture | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Turn of the pole | [Vondrák, Capitaine & Wallace 2011](https://doi.org/10.1051/0004-6361/201117274), A&A 534, A22 | published formula |
| Sea level since the ice age | after [Lambeck et al. 2014](https://doi.org/10.1073/pnas.1411762111) | published figures |
| Which places are in the great-circle test, and most of their positions | chosen from UNESCO's [World Heritage List](https://whc.unesco.org/en/list/86); positions compared with the list by way of an [npm snapshot](https://www.npmjs.com/package/@worldwideview/wwv-plugin-unesco-sites), and moved to the monument itself where the listing covers a wide area. No text or files copied | facts |
| Lettering | [IM Fell](https://fonts.google.com/specimen/IM+Fell+English) by Igino Marini, from type cut in the 1600s; [Alegreya Sans](https://github.com/huertatipografica/Alegreya-Sans) by Juan Pablo del Peral | [OFL 1.1](https://openfontlicense.org/) |

Sources for what we say about each place and thread are listed with the claims themselves.

Photographs in the popups are listed with their authors and licences in [PHOTOS.md](PHOTOS.md).
