var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.687000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_granicegminstowarzyszenia_1 = new ol.format.GeoJSON();
var features_granicegminstowarzyszenia_1 = format_granicegminstowarzyszenia_1.readFeatures(json_granicegminstowarzyszenia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_granicegminstowarzyszenia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_granicegminstowarzyszenia_1.addFeatures(features_granicegminstowarzyszenia_1);
var lyr_granicegminstowarzyszenia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_granicegminstowarzyszenia_1, 
                style: style_granicegminstowarzyszenia_1,
                popuplayertitle: 'granice gmin stowarzyszenia',
                interactive: false,
                title: '<img src="styles/legend/granicegminstowarzyszenia_1.png" /> granice gmin stowarzyszenia'
            });
var format_granicadolinygieczwi_2 = new ol.format.GeoJSON();
var features_granicadolinygieczwi_2 = format_granicadolinygieczwi_2.readFeatures(json_granicadolinygieczwi_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_granicadolinygieczwi_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_granicadolinygieczwi_2.addFeatures(features_granicadolinygieczwi_2);
var lyr_granicadolinygieczwi_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_granicadolinygieczwi_2, 
                style: style_granicadolinygieczwi_2,
                popuplayertitle: 'granica doliny giełczwi',
                interactive: true,
                title: '<img src="styles/legend/granicadolinygieczwi_2.png" /> granica doliny giełczwi'
            });
var format_Zabytki_3 = new ol.format.GeoJSON();
var features_Zabytki_3 = format_Zabytki_3.readFeatures(json_Zabytki_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zabytki_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zabytki_3.addFeatures(features_Zabytki_3);
cluster_Zabytki_3 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Zabytki_3
});
var lyr_Zabytki_3 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Zabytki_3, 
                style: style_Zabytki_3,
                popuplayertitle: 'Zabytki',
                interactive: true,
                title: '<img src="styles/legend/Zabytki_3.png" /> Zabytki'
            });
var format_Obiektyrekreacji_4 = new ol.format.GeoJSON();
var features_Obiektyrekreacji_4 = format_Obiektyrekreacji_4.readFeatures(json_Obiektyrekreacji_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Obiektyrekreacji_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Obiektyrekreacji_4.addFeatures(features_Obiektyrekreacji_4);
var lyr_Obiektyrekreacji_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Obiektyrekreacji_4, 
                style: style_Obiektyrekreacji_4,
                popuplayertitle: 'Obiekty rekreacji',
                interactive: true,
                title: '<img src="styles/legend/Obiektyrekreacji_4.png" /> Obiekty rekreacji'
            });
var format_Produktylokalne_5 = new ol.format.GeoJSON();
var features_Produktylokalne_5 = format_Produktylokalne_5.readFeatures(json_Produktylokalne_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Produktylokalne_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Produktylokalne_5.addFeatures(features_Produktylokalne_5);
var lyr_Produktylokalne_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Produktylokalne_5, 
                style: style_Produktylokalne_5,
                popuplayertitle: 'Produkty lokalne',
                interactive: true,
                title: '<img src="styles/legend/Produktylokalne_5.png" /> Produkty lokalne'
            });
var format_Dworcekolejowe_6 = new ol.format.GeoJSON();
var features_Dworcekolejowe_6 = format_Dworcekolejowe_6.readFeatures(json_Dworcekolejowe_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dworcekolejowe_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dworcekolejowe_6.addFeatures(features_Dworcekolejowe_6);
var lyr_Dworcekolejowe_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dworcekolejowe_6, 
                style: style_Dworcekolejowe_6,
                popuplayertitle: 'Dworce kolejowe',
                interactive: true,
                title: '<img src="styles/legend/Dworcekolejowe_6.png" /> Dworce kolejowe'
            });

lyr_OSMStandard_0.setVisible(true);lyr_granicegminstowarzyszenia_1.setVisible(true);lyr_granicadolinygieczwi_2.setVisible(true);lyr_Zabytki_3.setVisible(true);lyr_Obiektyrekreacji_4.setVisible(true);lyr_Produktylokalne_5.setVisible(true);lyr_Dworcekolejowe_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_granicegminstowarzyszenia_1,lyr_granicadolinygieczwi_2,lyr_Zabytki_3,lyr_Obiektyrekreacji_4,lyr_Produktylokalne_5,lyr_Dworcekolejowe_6];
lyr_granicegminstowarzyszenia_1.set('fieldAliases', {'gml_id': 'gml_id', 'JPT_SJR_KO': 'JPT_SJR_KO', 'JPT_POWIER': 'JPT_POWIER', 'JPT_KOD_JE': 'JPT_KOD_JE', 'JPT_NAZWA_': 'JPT_NAZWA_', 'JPT_ORGAN_': 'JPT_ORGAN_', 'JPT_JOR_ID': 'JPT_JOR_ID', 'WERSJA_OD': 'WERSJA_OD', 'WERSJA_DO': 'WERSJA_DO', 'WAZNY_OD': 'WAZNY_OD', 'WAZNY_DO': 'WAZNY_DO', 'JPT_KOD__1': 'JPT_KOD__1', 'JPT_NAZWA1': 'JPT_NAZWA1', 'JPT_ORGAN1': 'JPT_ORGAN1', 'JPT_WAZNA_': 'JPT_WAZNA_', 'ID_BUFORA_': 'ID_BUFORA_', 'ID_BUFORA1': 'ID_BUFORA1', 'ID_TECHNIC': 'ID_TECHNIC', 'IIP_PRZEST': 'IIP_PRZEST', 'IIP_IDENTY': 'IIP_IDENTY', 'IIP_WERSJA': 'IIP_WERSJA', 'JPT_KJ_IIP': 'JPT_KJ_IIP', 'JPT_KJ_I_1': 'JPT_KJ_I_1', 'JPT_KJ_I_2': 'JPT_KJ_I_2', 'JPT_OPIS': 'JPT_OPIS', 'JPT_SPS_KO': 'JPT_SPS_KO', 'ID_BUFOR_1': 'ID_BUFOR_1', 'JPT_ID': 'JPT_ID', 'JPT_POWI_1': 'JPT_POWI_1', 'JPT_KJ_I_3': 'JPT_KJ_I_3', 'JPT_GEOMET': 'JPT_GEOMET', 'JPT_GEOM_1': 'JPT_GEOM_1', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'REGON': 'REGON', 'RODZAJ': 'RODZAJ', });
lyr_granicadolinygieczwi_2.set('fieldAliases', {});
lyr_Zabytki_3.set('fieldAliases', {'NAZWA': 'NAZWA', 'Opis': 'Opis', });
lyr_Obiektyrekreacji_4.set('fieldAliases', {'Name': 'Name', 'Opis': 'Opis', });
lyr_Produktylokalne_5.set('fieldAliases', {'Name': 'Name', 'Opis': 'Opis', });
lyr_Dworcekolejowe_6.set('fieldAliases', {'Name': 'Name', 'Opis': 'Opis', });
lyr_granicegminstowarzyszenia_1.set('fieldImages', {'gml_id': 'TextEdit', 'JPT_SJR_KO': 'TextEdit', 'JPT_POWIER': 'TextEdit', 'JPT_KOD_JE': 'TextEdit', 'JPT_NAZWA_': 'TextEdit', 'JPT_ORGAN_': 'TextEdit', 'JPT_JOR_ID': 'TextEdit', 'WERSJA_OD': 'TextEdit', 'WERSJA_DO': 'TextEdit', 'WAZNY_OD': 'TextEdit', 'WAZNY_DO': 'TextEdit', 'JPT_KOD__1': 'TextEdit', 'JPT_NAZWA1': 'TextEdit', 'JPT_ORGAN1': 'TextEdit', 'JPT_WAZNA_': 'TextEdit', 'ID_BUFORA_': 'TextEdit', 'ID_BUFORA1': 'TextEdit', 'ID_TECHNIC': 'TextEdit', 'IIP_PRZEST': 'TextEdit', 'IIP_IDENTY': 'TextEdit', 'IIP_WERSJA': 'TextEdit', 'JPT_KJ_IIP': 'TextEdit', 'JPT_KJ_I_1': 'TextEdit', 'JPT_KJ_I_2': 'TextEdit', 'JPT_OPIS': 'TextEdit', 'JPT_SPS_KO': 'TextEdit', 'ID_BUFOR_1': 'TextEdit', 'JPT_ID': 'TextEdit', 'JPT_POWI_1': 'TextEdit', 'JPT_KJ_I_3': 'TextEdit', 'JPT_GEOMET': 'TextEdit', 'JPT_GEOM_1': 'TextEdit', 'SHAPE_LENG': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'REGON': 'TextEdit', 'RODZAJ': 'TextEdit', });
lyr_granicadolinygieczwi_2.set('fieldImages', {});
lyr_Zabytki_3.set('fieldImages', {'NAZWA': 'TextEdit', 'Opis': 'TextEdit', });
lyr_Obiektyrekreacji_4.set('fieldImages', {'Name': 'TextEdit', 'Opis': '', });
lyr_Produktylokalne_5.set('fieldImages', {'Name': 'TextEdit', 'Opis': 'TextEdit', });
lyr_Dworcekolejowe_6.set('fieldImages', {'Name': 'TextEdit', 'Opis': 'TextEdit', });
lyr_granicegminstowarzyszenia_1.set('fieldLabels', {'gml_id': 'no label', 'JPT_SJR_KO': 'no label', 'JPT_POWIER': 'no label', 'JPT_KOD_JE': 'no label', 'JPT_NAZWA_': 'no label', 'JPT_ORGAN_': 'no label', 'JPT_JOR_ID': 'no label', 'WERSJA_OD': 'no label', 'WERSJA_DO': 'no label', 'WAZNY_OD': 'no label', 'WAZNY_DO': 'no label', 'JPT_KOD__1': 'no label', 'JPT_NAZWA1': 'no label', 'JPT_ORGAN1': 'no label', 'JPT_WAZNA_': 'no label', 'ID_BUFORA_': 'no label', 'ID_BUFORA1': 'no label', 'ID_TECHNIC': 'no label', 'IIP_PRZEST': 'no label', 'IIP_IDENTY': 'no label', 'IIP_WERSJA': 'no label', 'JPT_KJ_IIP': 'no label', 'JPT_KJ_I_1': 'no label', 'JPT_KJ_I_2': 'no label', 'JPT_OPIS': 'header label - always visible', 'JPT_SPS_KO': 'no label', 'ID_BUFOR_1': 'no label', 'JPT_ID': 'no label', 'JPT_POWI_1': 'no label', 'JPT_KJ_I_3': 'no label', 'JPT_GEOMET': 'no label', 'JPT_GEOM_1': 'no label', 'SHAPE_LENG': 'no label', 'SHAPE_AREA': 'no label', 'REGON': 'no label', 'RODZAJ': 'no label', });
lyr_granicadolinygieczwi_2.set('fieldLabels', {});
lyr_Zabytki_3.set('fieldLabels', {'NAZWA': 'no label', 'Opis': 'no label', });
lyr_Obiektyrekreacji_4.set('fieldLabels', {'Name': 'no label', 'Opis': 'no label', });
lyr_Produktylokalne_5.set('fieldLabels', {'Name': 'no label', 'Opis': 'no label', });
lyr_Dworcekolejowe_6.set('fieldLabels', {'Name': 'no label', 'Opis': 'no label', });
lyr_Dworcekolejowe_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});