import {ApiInjector, MockApiInterface} from "@yunzhi/ng-mock-api";
import {Annotation} from "../entity/Annotation";
import {randomBoolean, randomNumber, randomString} from "@yunzhi/utils";

export function getAnnotationList(): Annotation[] {
  const annotationList = [] as Annotation[];
  for (let i = 0; i < 5; i++) {
    annotationList.push({
      beSuccess: randomBoolean(),
      personalId: randomNumber(10),
      errorMessage: randomString('', 10)
    } as Annotation)
  }
  return annotationList;
}

export class AnnotationApi implements MockApiInterface {
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/annotation/getAnnotationList/:id',
        result: getAnnotationList() as Annotation[]
      }];
  }
}
