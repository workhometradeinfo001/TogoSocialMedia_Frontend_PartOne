import React, { useContext, useEffect, useState } from 'react'
import Row from './ModelItems/Row'
import Card from './ModelItems/Card'
import Col from './ModelItems/Col'
import CardBody from './ModelItems/CardBody'
import CardFooter from './ModelItems/CardFooter'
import ModifyDiv from './ModelItems/ModifyDiv'
import Image from './ModelItems/Image'
import LinkA from './ModelItems/LinkA'
import Paragraph from './ModelItems/Paragraph'
import Button from './ModelItems/Button'
import MiddleNavbarContext from '../../../../../Context/TopMiddleNavbarContext/MiddleNavbarContext'
import { toast } from 'react-toastify'

const NewsFeedModel = () => {
  const { host } = useContext(MiddleNavbarContext);
  const [fetchPosts, setfetchPosts] = useState([]);
  const [poffset, setpoffset] = useState({page: 5, offset: 0})
  const btnStyleClass = "btn btn-outline-light w-100 text-dark fw-bold";
  // useEffect(() => {
  //   async function fetchData() {
  //     try {
  //       const url = `${host}/newsfeedpost?page=${poffset.page}&offset=${poffset.offset}`;
  //       const response = await fetch(url, {
  //         method: "GET",
  //         headers: {
  //           "Content-Type": "application/json"
  //         }
  //       });
  //       if (!response.ok) {
  //         toast.error("Try later.");
  //       }
  //       const data = await response.json();
  //       setfetchPosts(data);
  //     } catch (error) {
  //       toast.error("Something wrong!");
  //     }
  //   }
  //   fetchData();
  // });
  return (
    <div className='mt-4'
      style={{ width: "580px" }}
    >
      {fetchPosts && fetchPosts.length > 0
        ? (fetchPosts.map((post) =>
          <Row key={post.postId} mainStyle={'mb-4'}>
            <Card>
              <Col
                colStyle={"col-12 p-0"}
              >
                <CardBody
                  cardBodyStyle={"ps-0 pe-0"}
                >
                  <ModifyDiv
                    modifyDivStyle={"d-flex flex-row mb-3"}
                  >
                    <Image
                      imgSrc={post.postImg !== null && post.postImg}
                      imgClassName={"rounded-circle me-2 mt-1 bg-dark"}
                      imgAlt={""}
                      imgStyle={{ width: "30px", height: "30px" }}
                    />
                    <ModifyDiv
                      modifyDivStyle={"d-flex flex-column"}
                    >
                      <LinkA
                        linkHref={"/"}
                        linkClassName={"text-dark text-decoration-none p-0"}
                      >
                        {post.userFullName}
                      </LinkA>
                      <Paragraph
                        pText={post.postDate}
                        pStyle={{fontSize: "13px"}}
                      >
                      </Paragraph>
                    </ModifyDiv>
                  </ModifyDiv>

                  <ModifyDiv>
                    {post.postText && <Paragraph
                      pText={post.postText}
                    />}
                    {post.postImg && <Image
                      imgSrc={post.postImg}
                      imgClassName={"w-100 object-fit-fill"}
                      imgStyle={{ height: "300px" }}
                      imgAlt={""}
                    />}
                  </ModifyDiv>
                </CardBody>
                <CardFooter
                  cardFooterStyle={"card-footer bg-white"}
                >
                  <ModifyDiv
                    modifyDivStyle={"row d-flex flex-row"}
                  >
                    <Col
                      colStyle={"col-6 p-0"}
                    >
                      <Paragraph
                        pText={"48 likes"}
                        pStyle={{ fontSize: "13px" }}
                      />
                    </Col>
                    <Col
                      colStyle={"col-6 p-0 text-right"}
                    >
                      <Paragraph
                        pText={"7 comments"}
                        pStyle={{ fontSize: "13px" }}
                      />
                    </Col>
                    <ModifyDiv
                      modifyDivStyle={"col-6 ps-0"}
                    >
                      <Button
                        btnClassName={btnStyleClass}
                        btnText={`Like`}
                        btnStyleImg={<i className="fa-regular fa-thumbs-up"></i>}
                      />
                    </ModifyDiv>
                    <ModifyDiv
                      modifyDivStyle={"col-6 ps-0"}
                    >
                      <Button
                        btnClassName={btnStyleClass}
                        btnText={`Comment`}
                        btnStyleImg={<i className="fa-regular fa-comment"></i>}
                      />
                    </ModifyDiv>
                  </ModifyDiv>
                </CardFooter>
              </Col>
            </Card>
          </Row>
        )) : <Paragraph
          pText={"No Post Found!"}
        />
      }
    </div>
  )
}

export default NewsFeedModel
