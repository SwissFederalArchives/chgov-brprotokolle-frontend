import React, {useContext} from "react";
import {AppContext} from "../../AppContext";
import UrlValidation from "../../lib/UrlValidation";

export default function PdfViewer() {

    const {currentManifest} = useContext(AppContext);
    if (!currentManifest || !currentManifest.resource) {
        return <></>;
    }

    const id = currentManifest.resource.id;
    // The id comes from the manifest: a javascript: or data: URL as iframe src would run in our origin (NEAT-106).
    if (!UrlValidation.isURL(id)) {
        return <></>;
    }

    return <iframe className="aiiif-viewer" src={id} title={id}/>;
}
