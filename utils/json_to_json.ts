import * as fs from "fs";

const PATH_TO_JSON_INPUT: string = "2026-11-27_soundtracks.json";
const PATH_TO_JSON_OUTPUT: string = "dataframe.json";

type Soundtrack = {
    VideoTitle: string[],
    Idx: number[],
    Section: string[],
    Band: string[],
    SongTitle: string[],
    Discogs: boolean[],
    Found: string[]
};

const openFile = (path_to_file: string): object => {
    const json_file: string = fs.readFileSync(path_to_file, "utf-8");
    const result: object = JSON.parse(json_file);
    return result;
};

const writeToJSON = (path_to_file: string, data: Soundtrack): void => {
    fs.writeFile(path_to_file, JSON.stringify(data, null, 2), "utf8", (err) => {
        if (err) throw err;
        }
    );
};

const createData = (path_to_data: object): Soundtrack => {
    let result: Soundtrack = {
        VideoTitle: [],
        Idx: [],
        Section: [],
        Band: [],
        SongTitle: [],
        Discogs: [],
        Found: []
    };
    for (let record of path_to_data) {
        for (let r of record["Soundtrack"]) {
            result["VideoTitle"].push(record["Title"]);
            result["Idx"].push(r[0]);
            result["Section"].push(r[1]);
            result["Band"].push(r[2]);
            result["SongTitle"].push(r[3]);
            if (r[4].includes("discogs")) {
                result["Discogs"].push(true);
            }
            else {
                result["Discogs"].push(false);
            }
            if (r[5].includes("youtube")) {
                result["Found"].push("YT");
            }
            else if (r[5].includes("??")) {
                result["Found"].push("??");
            }
            else if (r[5].includes("Contact Me")) {
                result["Found"].push("Offline");
            }
            else if (r[5].includes("soundcloud")) {
                result["Found"].push("SC");
            }
            else if (r[5].includes("Bandcamp")) {
                result["Found"].push("BC");
            }
            else {
                result["Found"].push("Other");
            };
        }
    };
    return result;
};

const json_input: object = openFile(PATH_TO_JSON_INPUT);
const new_json: Soundtrack = createData(json_input);
writeToJSON(PATH_TO_JSON_OUTPUT,new_json);