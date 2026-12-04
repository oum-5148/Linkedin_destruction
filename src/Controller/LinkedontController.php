<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class LinkedontController extends AbstractController
{
    #[Route('/linkedont', name: 'app_linkedont')]
    public function index(): Response
    {
        return $this->render('linkedont/index.html.twig');
    }
}
