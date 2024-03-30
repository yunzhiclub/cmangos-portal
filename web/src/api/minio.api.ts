import { ApiInjector, MockApiInterface, RequestOptions } from "@yunzhi/ng-mock-api";
import { random } from "lodash";
import { randomBoolean, randomNumber, randomString } from "@yunzhi/utils";
import { MinioObject } from "src/entity/minio-object";

export class MinioApi implements MockApiInterface {
    getInjectors(): ApiInjector[] {
        return [
            {
                url: '/minio/getAllImagesByBucketName/:bucketName',
                method: 'POST',
                result: (params: { bucketName: string }, options: RequestOptions) => {
                    const result = [] as MinioObject[];
                    for (let i = 0; i < 20; i++) {
                        const beDir = randomBoolean() && randomBoolean();
                        let beImage = false;
                        let beJson = false;
                        let beXml = false;
                        if (!beDir && (randomBoolean() || randomBoolean())) {
                            beImage = true;
                        }
                        if (!beImage) {
                            randomBoolean() ? beJson = true : randomBoolean() && random() ? beXml = false : beXml = true;
                        }
                        result.push({
                            name: randomString("name"),
                            beDir: beDir,
                            beDeleteMarker: false,
                            beImage: beImage,
                            beJson: beJson,
                            beXml: beXml,
                            url: beImage ? '/assets/images/blue-login-background-rotate.png' : ''
                        } as MinioObject);
                    }
                    return result;
                }
            },
            {
                url: '/minio/deleteObjects/:bucketName',
                method: 'DELETE'
            },{
                url: '/minio/getAllBuckets',
                method: 'GET',
                description: '获取所有的minioBucket',
                result: (urlMatch: string[], options: RequestOptions) => {
                    return [
                        {
                            name: '桶1'
                        },{
                            name: '桶2'
                        },{
                            name: '桶5'
                        }
                    ];
                }
            },
        ]
    }
}
